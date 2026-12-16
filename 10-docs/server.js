const express=require('express'), PDF=require('pdfkit'), QR=require('qrcode'), Excel=require('exceljs');
const path=require('node:path'), orders=require('./data/orders');
const app=express(), port=Number(process.env.PORT||3000);
const base=new URL(process.env.BASE_URL||'http://localhost:'+port);
const sum=o=>o.items.reduce((s,i)=>s+i.price*i.qty,0);
const money=n=>new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB'}).format(n).replace(/\u00a0/g,' ');
const filter=status=>status?orders.filter(o=>o.status===status):orders;
app.param('id',(req,res,next,id)=>{req.order=orders.find(o=>String(o.id)===id);if(!req.order)return res.status(404).json({error:'Заказ не найден'});next();});
app.get('/api/orders',(req,res)=>res.json(filter(req.query.status)));
app.get(['/api/orders/excel','/api/reports/orders.xlsx'],async(req,res)=>{
 const selected=filter(req.query.status), book=new Excel.Workbook();
 const summary=book.addWorksheet('Сводка'), detail=book.addWorksheet('Позиции');
 summary.addRow(['Заказ','Дата','Клиент','Статус','Сумма']);
 detail.addRow(['Заказ','Товар','Количество','Цена','Сумма']);
 for(const order of selected){
   const first=detail.rowCount+1;
   for(const i of order.items){const n=detail.rowCount+1;detail.addRow([order.id,i.title,i.qty,i.price,{formula:'C'+n+'*D'+n,result:i.qty*i.price}]);}
   summary.addRow([order.id,order.date,order.customer,order.status,{formula:"SUM('Позиции'!E"+first+':E'+detail.rowCount+')',result:sum(order)}]);
 }
 const end=summary.rowCount;
 summary.addRow(['Итого',null,null,null,{formula:end>1?'SUM(E2:E'+end+')':'SUM(0)',result:selected.reduce((a,o)=>a+sum(o),0)}]);
 summary.addRow(['Число заказов',null,null,null,{formula:end>1?'COUNTA(A2:A'+end+')':'COUNTA(A4:A4)',result:selected.length}]);
 for(const [sheet,last] of [[summary,end],[detail,detail.rowCount]]){
  sheet.views=[{state:'frozen',ySplit:1}];
  sheet.autoFilter={from:'A1',to:'E'+last};
  const header=sheet.getRow(1);header.font={bold:true,color:{argb:'FFFFFFFF'}};header.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF223B65'}};
  for(const column of sheet.columns){let max=12;column.eachCell({includeEmpty:false},cell=>{max=Math.max(max,String(cell.value?.result??cell.value??'').length+2);});column.width=Math.min(65,max);}
  sheet.getColumn(5).numFmt='#,##0.00 "₽"';
 }
 detail.getColumn(4).numFmt='#,##0.00 "₽"';
 res.attachment('orders.xlsx').type('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet').send(Buffer.from(await book.xlsx.writeBuffer()));
});
app.get('/api/orders/:id/pdf',async(req,res)=>{
 const order=req.order, url=new URL('/api/orders/'+order.id,base).href;
 const qr=await QR.toBuffer(url,{width:240,margin:1});
 const doc=new PDF({size:'A4',margin:40,bufferPages:true});
 const filename='order-'+order.id+'.pdf';
 res.type('application/pdf').set('Content-Disposition',(req.query.download==='1'?'attachment':'inline')+'; filename="'+filename+'"');
 doc.pipe(res);
 doc.registerFont('Regular',path.join(__dirname,'fonts/DejaVuSans.ttf'));
 doc.registerFont('Bold',path.join(__dirname,'fonts/DejaVuSans-Bold.ttf'));
 const heads=[['Наименование',45,295,'left'],['Кол-во',345,55,'right'],['Цена',405,65,'right'],['Сумма',475,74,'right']];
 let y=0;
 function header(first){
  doc.font('Bold').fontSize(18).fillColor('#223b65').text('Заказ № '+order.id,45,46);
  doc.font('Regular').fontSize(10).text(first?order.date+'  •  '+order.customer+'  •  '+order.status:'Продолжение списка позиций',45,76);
  if(first){doc.image(qr,475,42,{width:70});y=126;}else y=106;
  doc.roundedRect(40,y,515,24,4).fill('#223b65');
  doc.fillColor('#ffffff').font('Bold').fontSize(9);
  for(const [label,x,width,align] of heads)doc.text(label,x,y+7,{width,align,lineBreak:false});
  y+=30;doc.fillColor('#192337').font('Regular').fontSize(10);
 }
 header(true);
 for(const i of order.items){
   const height=doc.heightOfString(i.title,{width:295})+14;
   if(y+height>745){doc.addPage();header(false);}
   const values=[i.title,String(i.qty),money(i.price),money(i.qty*i.price)];
   heads.forEach(([,x,width,align],idx)=>doc.text(values[idx],x,y+3,{width,align}));
   y+=height;doc.save().strokeColor('#dde4ef').moveTo(40,y-4).lineTo(555,y-4).stroke().restore();
 }
 if(y+32>745){doc.addPage();header(false);}
 doc.font('Bold').fontSize(13).text('Итого: '+money(sum(order)),45,y+10,{width:504,align:'right'});
 const pages=doc.bufferedPageRange();
 for(let i=0;i<pages.count;i++){
   doc.switchToPage(pages.start+i);
   doc.font('Regular').fontSize(9).fillColor('#566277').text('Страница '+(i+1)+' из '+pages.count,45,784,{width:504,align:'right',lineBreak:false});
 }
 doc.end();
});
app.get('/api/orders/:id',(req,res)=>res.json(req.order));
app.use(express.static(path.join(__dirname,'public')));
app.use((err,req,res,next)=>{console.error(err.message);if(res.headersSent)return next(err);res.status(500).json({error:'Не удалось сформировать документ'});});
app.listen(port,()=>console.log('Server: '+base.href));
