const express = require('express');
const path = require('node:path');
const app = express();
const news = [
  {id:1,title:'Small bundles, faster starts',category:'PERFORMANCE',summary:'Load the essentials first and defer work the reader may not need.'},
  {id:2,title:'Designing for interrupted connections',category:'PWA',summary:'Keep the last useful response on the device and tell readers when they are offline.'},
  {id:3,title:'Make request failures legible',category:'WEB PLATFORM',summary:'An explicit unavailable state is more useful than a blank loading screen.'}
];
app.get('/api/news', (req,res) => res.set('Cache-Control','no-store').json({items:news,serverTime:new Date().toISOString()}));
app.get('/api/tips', (req,res) => setTimeout(() => res.set('Cache-Control','no-store').json({tip:'Keep your offline screen lightweight and independent of remote assets.',updatedAt:new Date().toISOString()}),650));
app.get('/sw.js', (req,res) => res.set('Cache-Control','no-cache').sendFile(path.join(__dirname,'public','sw.js')));
app.use(express.static(path.join(__dirname,'public')));
app.listen(process.env.PORT || 3000, () => console.log('DevPulse is ready'));
