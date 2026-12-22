// One design per stable code. Material suggestions must be confirmed on a sample.
const range = [
 ['01','Mesh Race Singlet','Vermilion','#cd3824','Race day','A low neckline and narrow shoulder straps leave room for a full arm swing. The broad back panel takes a club name above the bib line.','Light polyester mesh with contrast side panels','Slim race cut','Chest and upper back'],
 ['02','Raglan Club Tee','Chalk / pine','#edecea','Club training','Fine piping follows the shoulder seams on this crew neck tee. Keep the chest clear for a crest or run a sponsor line across the back.','Polyester jersey with stretch','Shaped through the waist','Chest, sleeve and back'],
 ['04','3″ Split Shorts','Graphite','#333437','Race day','A curved split hem opens with the stride. Contrast binding can pick up a colour from the club singlet.','Lightweight stretch woven shell','Short, relaxed leg','Lower front leg'],
 ['08','Grid Half Zip','Ochre','#bf893a','Cold starts','A high collar and half zip let runners adjust coverage on the move. The small grid texture keeps the front understated.','Polyester grid fleece','Close fit with room for a base layer','Left chest and upper back'],
 ['03','Printed Training Vest','Lichen','#929e75','Club training','A higher neck and wider shoulder give more coverage than a race singlet. The tonal side print leaves a clear space for the club crest.','Light polyester knit with digital print','Straight cut','Centre chest and back'],
 ['05','Pocket Half Tights','Espresso','#513431','Distance','A wide waistband and flat side pocket keep the front simple. Choose the leg length and pocket size at sampling.','Nylon and elastane stretch knit','High rise, mid-thigh length','Outer thigh'],
 ['06','2-in-1 Run Shorts','Olive grey','#64655a','Distance','A loose outer short sits over a longer, close-fitting liner. The drawcord and hem binding can match the club colours.','Woven shell and stretch jersey liner','Relaxed shell, fitted liner','Outer leg and liner hem'],
 ['07','Thermal Long Sleeve','Claret','#6c3944','Winter training','A crew neck base layer with curved seams and a longer hem. Contrast stitching can carry a second team colour.','Brushed stretch jersey','Fitted base layer','Chest and forearm'],
 ['09','Hooded Running Shell','Mist','#b3bcc7','Warm-up','A full zip and close hood give extra coverage before the start. The fabric finish and seam construction can be specified with your club.','Light nylon ripstop','Easy layering cut','Chest and upper sleeve'],
 ['10','Winter Pocket Tights','Pine','#233e35','Winter training','A wide waistband sits flat under a club top. Curved panels leave space for a side pocket and a small team mark.','Brushed nylon and elastane knit','High rise, ankle length','Hip or calf'],
 ['11','Tapered Warm-up Pants','Carbon','#2d2d32','Warm-up','A relaxed upper leg tapers to a ribbed cuff. Zipped side pockets keep small essentials together on the way to training.','Polyester double knit','Tapered with a cuffed ankle','Upper thigh'],
 ['12','Woven Trail Pants','Stone','#a49a92','Trail','Shaped knees and short ankle zips allow the fit to open up over shoes. A drawcord adjusts the waist.','Stretch woven nylon','Regular cut, articulated knee','Thigh or side panel']
].map(([id,name,colour,hex,use,description,fabric,fit,mark])=>({
 id,code:'XK-R'+id,name,colour,hex,use,description,fabric,fit,mark,
 part:(Number(id)-1)%6<3?'Tops':'Bottoms',season:Number(id)<7?'Summer':'Winter',image:'images/r'+id+'.webp'
}));
