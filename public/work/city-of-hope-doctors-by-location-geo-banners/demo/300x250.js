(function (lib, img, cjs, ss, an) {

var p; // shortcut to reference prototypes
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [];



lib.updateListCache = function (cacheList) {		
	for(var i = 0; i < cacheList.length; i++) {		
		if(cacheList[i].cacheCanvas)		
			cacheList[i].updateCache();		
	}		
};		

lib.addElementsToCache = function (textInst, cacheList) {		
	var cur = textInst;		
	while(cur != exportRoot) {		
		if(cacheList.indexOf(cur) != -1)		
			break;		
		cur = cur.parent;		
	}		
	if(cur != exportRoot) {		
		var cur2 = textInst;		
		var index = cacheList.indexOf(cur);		
		while(cur2 != cur) {		
			cacheList.splice(index, 0, cur2);		
			cur2 = cur2.parent;		
			index++;		
		}		
	}		
	else {		
		cur = textInst;		
		while(cur != exportRoot) {		
			cacheList.push(cur);		
			cur = cur.parent;		
		}		
	}		
};		

lib.gfontAvailable = function(family, totalGoogleCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], gFontsUpdateCacheList);		

	loadedGoogleCount++;		
	if(loadedGoogleCount == totalGoogleCount) {		
		lib.updateListCache(gFontsUpdateCacheList);		
	}		
};		

lib.tfontAvailable = function(family, totalTypekitCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], tFontsUpdateCacheList);		

	loadedTypekitCount++;		
	if(loadedTypekitCount == totalTypekitCount) {		
		lib.updateListCache(tFontsUpdateCacheList);		
	}		
};
// symbols:



(lib.drphoto = function() {
	this.initialize(img.drphoto);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,148,152);


(lib.yellow = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F1AB00").s().p("AnzH0IAAvnIPnAAIAAPng");
	this.shape.setTransform(50,50);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,100);


(lib.Title = function(mode,startPosition,loop) {
if (loop == null) { loop = false; }	this.initialize(mode,startPosition,loop,{});

	// 图层 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#606261").s().p("AgFAGQgCgDAAgDQAAgCACgCQADgDACAAQADAAACADQADACAAACQAAADgDADQgCACgDAAQgCAAgDgCg");
	this.shape.setTransform(139.3,25.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#606261").s().p("AgRArIgSAAIAAhVIASAAQASAAAHACQAIACAFAEQAIAGAEAJQADAIAAALQAAAMgDAJQgEAIgIAGQgFAEgHACQgIACgOAAgAgVAfIALAAQAKAAAEgCQAFgBADgDQAFgFACgFQADgHAAgIQAAgHgDgGQgCgHgFgDQgDgEgGgBQgEgCgKABIgFAAIgFAAg");
	this.shape_1.setTransform(133.2,21.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#606261").s().p("AgFAGQgCgDAAgDQAAgCACgCQADgDACAAQADAAACADQADACAAACQAAADgDADQgCACgDAAQgCAAgDgCg");
	this.shape_2.setTransform(126.8,25.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#606261").s().p("AgVAAIgDgEIgCgGIAAAGIgBAFIgJAqIgNAAIAUhZIAZA1IACAFIACAHIAEgJIABgDIAZg1IAUBZIgMAAIgKgrIgBgEIgBgGIgBAGIgCAFIgXAtg");
	this.shape_3.setTransform(119.8,21.9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#606261").s().p("AgKAPIAKggIALAEIgOAfg");
	this.shape_4.setTransform(109.2,26.5);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#606261").s().p("AAOAdIAAgdQAAgKgDgDQgDgEgGAAQgEAAgDACQgEABgCADIgCAFIAAAJIAAAaIgNAAIAAg3IAMAAIAAAJQAEgFAFgDQAFgDAGAAQAHAAAEACQAEACADAEIACAFIABALIAAAhg");
	this.shape_5.setTransform(103.9,23.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#606261").s().p("AgLAcQgFgDgFgEQgEgFgCgEQgDgGAAgGQAAgFADgGQACgFAEgFQAFgDAFgDQAGgCAFAAQAGAAAGACQAFACAFAFQAEAEACAFQADAGAAAFQAAAGgDAGQgCAEgEAFQgFAEgFADQgGACgGAAQgFAAgGgCgAgLgMQgFAFAAAHQAAAIAFAFQAFAGAGAAQAHAAAFgGQAFgFAAgIQAAgHgFgFQgFgGgHAAQgGAAgFAGg");
	this.shape_6.setTransform(96.8,23.4);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#606261").s().p("AgUAWQgIgJAAgNQAAgMAIgJQAJgIAMAAQANAAAIAHQAHAJAAANIAAACIgrAAQAAAHAEAFQAEAEAGAAQAGAAAFgDQADgCADgGIALAGQgEAJgIADQgHAFgIAAQgNAAgIgIgAgJgPQgEADgBAGIAdAAQAAgGgEgDQgEgDgGAAQgFAAgFADg");
	this.shape_7.setTransform(90,23.4);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#606261").s().p("AgWArIAAhVIAPAAIAABJIAdAAIAAAMg");
	this.shape_8.setTransform(84.3,21.9);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#606261").s().p("AgUAWQgIgJAAgNQAAgMAJgJQAHgIANAAQANAAAHAHQAIAJAAANIAAACIgsAAQABAHAEAFQAEAEAGAAQAGAAAFgDQAEgCADgGIAKAGQgFAJgGADQgHAFgJAAQgNAAgIgIgAgIgPQgFADgBAGIAeAAQgBgGgEgDQgEgDgGAAQgGAAgDADg");
	this.shape_9.setTransform(74.1,23.4);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#606261").s().p("AgUAnQgHgJAAgOQAAgNAHgHQAHgIALAAQAGAAAFADQAEACADAGIAAgtIAMAAIAABaIgMAAIAAgHQgEAFgEACQgFADgFAAQgMAAgGgIgAgKADQgEAFAAAJQAAAJAEAEQAEAFAGAAQAHAAAFgFQAEgFAAgJQAAgIgEgFQgEgEgHAAQgGAAgFAEg");
	this.shape_10.setTransform(67,21.7);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#606261").s().p("AgFAGQgCgDAAgDQAAgCACgCQADgDACAAQADAAACADQADACAAACQAAADgDADQgCACgDAAQgCAAgDgCg");
	this.shape_11.setTransform(58.4,25.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#606261").s().p("AgaArIAAhVIAVAAIANABQAEABADACQAEADACAFQACAFAAAFQAAAHgDAFQgDAEgGADQAIAAAEAGQAEAFABAIQAAAGgCAEIgGAIQgDAEgGACQgEABgMAAgAgNAgIAFAAIAKgBIAGgDQACgBABgDQACgDAAgDQAAgFgCgDQgCgCgCgCIgFgBIgGgBIgEAAIgFAAgAgNgFIAGAAQAJgBADgDQAFgCAAgHQAAgGgFgEQgDgCgJAAIgGAAg");
	this.shape_12.setTransform(53.4,21.9);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#606261").s().p("AgFAGQgCgDAAgDQAAgCACgCQADgDACAAQADAAACADQADACAAACQAAADgDADQgCACgDAAQgCAAgDgCg");
	this.shape_13.setTransform(47.9,25.5);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#606261").s().p("AgIAqQgIgDgHgHQgGgGgDgIQgEgJAAgJQAAgIAEgJQADgIAGgGQAHgHAIgDQAIgDAJAAQAIAAAGACQAHACAHAFIgBAOQgGgFgHgDQgGgCgHAAQgNAAgJAJQgJAJAAANQAAAOAIAJQAJAJAMAAQAIAAAHgDQAGgCAHgGIAAAQQgGAEgGACQgHACgIAAQgJAAgIgDg");
	this.shape_14.setTransform(41.7,21.9);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#606261").s().p("AgUAWQgHgJAAgNQAAgNAHgIQAHgIALAAQAGAAAFADQAEACADAGIAAgJIAMAAIAAA3IgMAAIAAgHQgEAEgEADQgFACgFAAQgMAAgGgIgAgKgNQgEAFAAAIQAAAJAEAFQAEAEAGABQAHgBAFgEQAEgGAAgIQAAgIgEgFQgEgFgHAAQgGABgFAEg");
	this.shape_15.setTransform(30.1,23.4);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#606261").s().p("AgFAsIAAg3IALAAIAAA3gAgFgdQgCgDAAgDQAAgDACgCQADgDACAAQADAAADADQACACAAADQAAAEgCACQgDACgDAAQgCAAgDgCg");
	this.shape_16.setTransform(25.3,21.8);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#606261").s().p("AgRAdIAAg3IAMAAIAAAJQACgFADgDQADgDAFAAIAFABIAFACIgEALIgEgCIgEgBQgGAAgCAFQgDAFAAALIAAAZg");
	this.shape_17.setTransform(22.1,23.3);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#606261").s().p("AgUAWQgHgJAAgNQAAgNAHgIQAHgIALAAQAGAAAFADQAEACADAGIAAgJIAMAAIAAA3IgMAAIAAgHQgEAEgEADQgFACgFAAQgMAAgGgIgAgKgNQgEAFAAAIQAAAJAEAFQAEAEAGABQAHgBAFgEQAEgGAAgIQAAgIgEgFQgEgFgHAAQgGABgFAEg");
	this.shape_18.setTransform(15.6,23.4);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#606261").s().p("AgVAAIgDgEIgCgGIAAAGIgBAFIgJAqIgNAAIAUhZIAZA1IACAFIACAHIAEgJIABgDIAZg1IAUBZIgMAAIgKgrIgBgEIgBgGIgBAGIgCAFIgXAtg");
	this.shape_19.setTransform(7.2,21.9);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#606261").s().p("AgFAGQgCgDAAgDQAAgCACgCQADgDACAAQADAAACADQADACAAACQAAADgDADQgCACgDAAQgCAAgDgCg");
	this.shape_20.setTransform(106.3,10.1);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#606261").s().p("AgRArIgSAAIAAhVIASAAQASAAAHACQAIACAFAEQAIAGAEAJQADAJAAAKQAAAMgDAIQgEAJgIAGQgFAEgHACQgIACgOAAgAgVAfIALAAQAKAAAEgCQAFgBADgDQAFgFACgFQADgHAAgIQAAgHgDgGQgCgGgFgFQgDgCgGgCQgEgCgKABIgFAAIgFAAg");
	this.shape_21.setTransform(100.2,6.5);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#606261").s().p("AgFAGQgCgDAAgDQAAgCACgCQADgDACAAQADAAACADQADACAAACQAAADgDADQgCACgDAAQgCAAgDgCg");
	this.shape_22.setTransform(93.8,10.1);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#606261").s().p("AgVAAIgDgEIgCgGIAAAGIgBAFIgJAqIgNAAIAUhZIAZA1IACAFIACAHIAEgJIABgDIAZg1IAUBZIgMAAIgKgrIgBgEIgBgGIgBAGIgCAFIgXAtg");
	this.shape_23.setTransform(86.8,6.5);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#606261").s().p("AgLAPIALggIAMAEIgPAfg");
	this.shape_24.setTransform(76.3,11.1);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#606261").s().p("AAOAdIAAgdQAAgKgDgDQgDgEgGAAQgEAAgDACQgEABgCADIgCAFIAAAJIAAAaIgNAAIAAg3IAMAAIAAAJQAEgFAFgDQAFgDAGAAQAHAAAEACQAEACADAEIACAFIABALIAAAhg");
	this.shape_25.setTransform(71,7.9);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#606261").s().p("AgUAWQgIgJAAgNQAAgMAIgJQAJgIAMAAQANAAAHAIQAIAHAAAOIAAACIgsAAQABAHAEAFQAEAEAGAAQAGAAAFgDQADgCAEgGIAKAGQgFAJgGADQgIAFgIAAQgNAAgIgIgAgIgPQgFADgBAGIAdAAQAAgGgEgDQgEgDgGAAQgGAAgDADg");
	this.shape_26.setTransform(64.1,8);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#606261").s().p("AgFAsIAAg3IALAAIAAA3gAgEgdQgDgDAAgDQAAgDADgCQACgDACAAQADAAADADQACACAAADQAAAEgCACQgDACgDAAQgCAAgCgCg");
	this.shape_27.setTransform(59.2,6.4);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#606261").s().p("AgQgGIgFgFIgEgFIAAA7IgMAAIAAhYIA1AzIAFAFIAEAFIAAg6IANAAIAABYg");
	this.shape_28.setTransform(52.8,6.5);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#606261").s().p("AgRAdIAAg3IAMAAIAAAJQACgFADgDQADgDAFAAIAFABIAFACIgEALIgEgCIgEgBQgGAAgCAFQgDAFAAALIAAAZg");
	this.shape_29.setTransform(42.7,7.9);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#606261").s().p("AgUAWQgHgIAAgOQAAgNAHgIQAHgIALAAQAGAAAFADQAEACADAGIAAgJIAMAAIAAA2IgMAAIAAgGQgEAEgEACQgFADgFAAQgMAAgGgIgAgKgMQgEAEAAAIQAAAJAEAFQAEAEAGAAQAHAAAFgEQAEgGAAgIQAAgIgEgFQgEgFgHAAQgGABgFAFg");
	this.shape_30.setTransform(36.3,8);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#606261").s().p("AgRArIgSAAIAAhVIASAAQASAAAHACQAIACAFAEQAIAGAEAJQADAJAAAKQAAAMgDAIQgEAJgIAGQgFAEgHACQgIACgOAAgAgVAfIALAAQAKAAAEgCQAFgBADgDQAFgFACgFQADgHAAgIQAAgHgDgGQgCgGgFgFQgDgCgGgCQgEgCgKABIgFAAIgFAAg");
	this.shape_31.setTransform(28.7,6.5);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#606261").s().p("AgPAGIAAgLIAfAAIAAALg");
	this.shape_32.setTransform(21.7,8);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#606261").s().p("AAOAtIAAgcQAAgLgDgDQgDgDgGAAQgEAAgDAAQgEACgCADIgCAFIAAAKIAAAZIgNAAIAAhaIAMAAIAAAtQAEgFAFgEQAFgCAGAAQAHAAAEACQAEACADAEIACAEIABALIAAAhg");
	this.shape_33.setTransform(15.8,6.2);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#606261").s().p("AgFAsIAAg3IAMAAIAAA3gAgFgdQgCgDAAgDQAAgDACgCQADgDACAAQAEAAACADQACACAAADQAAAEgCACQgCACgEAAQgCAAgDgCg");
	this.shape_34.setTransform(10.7,6.4);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#606261").s().p("AgGArIAAgnIgdguIAPAAIASAeIABADIABADIACgDIACgEIASgdIAOAAIgdAuIAAAng");
	this.shape_35.setTransform(5.6,6.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-2.8,143.3,33.8);


(lib.PhD = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.instance = new lib.drphoto();
	this.instance.parent = this;
	this.instance.setTransform(0,10);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,10,148,152);


(lib.logo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#817A68").s().p("AgIBMIAAg7IguhcIAVAAIATArIAIARIAGAPIABAAIAIgPIAGgRIAUgrIAUAAIgtBcIAAA7g");
	this.shape.setTransform(273.7,54.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#817A68").s().p("AgsBMIAAiXIBWAAIAAARIhCAAIAAAvIA4AAIAAAPIg4AAIAAA3IBFAAIAAARg");
	this.shape_1.setTransform(259.8,54.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#817A68").s().p("AgpBMIAAiXIATAAIAACGIBBAAIAAARg");
	this.shape_2.setTransform(245.5,54.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#817A68").s().p("AgqBMIAAiXIAUAAIAACGIBBAAIAAARg");
	this.shape_3.setTransform(231.5,54.9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#817A68").s().p("AAqBMIgPguIg2AAIgPAuIgTAAIAziXIAUAAIA0CXgAAWAOIgHgWIgHgZIgIgZIAAAAIgHAZIgIAZIgHAWIAsAAg");
	this.shape_4.setTransform(216.1,54.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#817A68").s().p("AgKBMIgwiXIAUAAIAYBRIAIAZIAGAZIABAAIAHgZIAHgZIAZhRIATAAIgwCXg");
	this.shape_5.setTransform(201,54.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#817A68").s().p("AgsBLIAAiWIBWAAIAAAQIhCAAIAAAwIA4AAIAAAPIg4AAIAAA3IBFAAIAAAQg");
	this.shape_6.setTransform(313.2,21);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#817A68").s().p("AgyBLIAAiWIAvAAQAPAAAMAFQANAEAHAKQAHAKAAAQQAAAQgHAKQgHAKgNAEQgMAFgPABIgbAAIAAA7gAgeAAIAYAAQASAAALgHQAJgHAAgQQAAgQgKgGQgJgHgTAAIgYAAg");
	this.shape_7.setTransform(297.7,21);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#817A68").s().p("AghBEQgOgJgIgSQgIgRgBgYQABgYAIgRQAIgSAOgJQAPgJASAAQATAAAPAJQAOAJAIASQAIARABAYQgBAYgIARQgIASgOAJQgPAKgTAAQgSAAgPgKgAgggsQgMAQAAAcQAAASAGAOQAFAOAKAIQAKAHANABQAOgBAKgHQAKgIAFgOQAGgOAAgSQAAgcgMgQQgMgQgVAAQgTAAgNAQg");
	this.shape_8.setTransform(280,21);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#817A68").s().p("AgqBLIAAiWIAUAAIAACGIBBAAIAAAQg");
	this.shape_9.setTransform(264.7,21);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#817A68").s().p("AgsBLIAAiWIBWAAIAAAQIhCAAIAAAwIA4AAIAAAPIg4AAIAAA3IBFAAIAAAQg");
	this.shape_10.setTransform(249.9,21);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#817A68").s().p("AgJBLIAAiGIgtAAIAAgQIBtAAIAAAQIguAAIAACGg");
	this.shape_11.setTransform(234.3,21);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#817A68").s().p("AAiBLIg2hdIgQggIgBAAIACAYIAAAXIAABOIgSAAIAAiWIAUAAIA2BeIAQAfIABAAIgCgXIAAgZIAAhNIASAAIAACWg");
	this.shape_12.setTransform(217.8,21);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#817A68").s().p("AAqBLIgPguIg2AAIgPAuIgTAAIAziWIAUAAIA0CWgAAWAOIgHgWIgHgZIgIgaIAAAAIgHAaIgIAZIgHAWIAsAAg");
	this.shape_13.setTransform(201.3,21);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// flash0.ai
	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#817A66").s().p("AgaAcQgKgLAAgRQAAgQAKgLQALgKAPAAQARAAAKAKQAKALAAAQQAAARgKALQgLAKgQAAQgQAAgKgKgAgVgYQgKAJAAAPQAAAQAKAJQAIAJANAAQAOAAAJgJQAJgJAAgQQAAgPgJgJQgJgJgOAAQgNAAgIAJgAgBACIgEAAIAAASIgHAAIAAgqIAMAAQAPAAAAANQAAAJgJABIAMASIgHABgAgFgCIAFAAQAHAAAAgHQAAgGgHAAIgFAAg");
	this.shape_14.setTransform(166.9,61.2,0.824,0.826);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#0074BC").s().p("Al/GAIAAr/IL/AAIAAL/gAgcgUQgIAVgBAfQgGBHAPB8QANBhAHAbQABABAAAAQAAAAAAAAQAAAAABAAQAAAAAAAAQABAAAAAAQAAAAABgBQAAAAAAAAQAAgBAAAAQgGhxAIhQQAoBKBMA5QAGAhAEASQAEACgBgDQgHilALhzQArBMBIBEQAnAkAiAXQAAAAAAAAQABAAAAAAQAAAAAAAAQABAAAAgBQAAAAAAAAQAAgBAAAAQAAAAAAAAQAAgBAAAAQgngqgng6QhNhzgMhcQgKhOALgyQBAgNBBgeQAhgQAggTQABAAAAAAQAAAAAAAAQABAAAAgBQAAAAgBAAQAAgBAAAAQAAAAAAAAQgBgBAAAAQgBAAAAABQg6AQgdAHQhQARgsgHQgygPhPhEQARgTASgWQAAAAAAgBQAAAAAAAAQAAgBAAAAQAAgBAAAAQAAAAgBgBQAAAAgBAAQAAAAAAABQgBAAAAAAIgoAkIgngkQAAAAgBAAQAAgBAAAAQgBAAAAAAQAAABgBAAQAAAAAAABQAAAAAAABQAAAAAAAAQAAABAAAAIAhApQhOBCgxAPQhCALiQgqQgBgBgBAAQAAAAgBABQAAAAAAAAQAAAAgBABQAAAAAAAAQAAABAAAAQABAAAAAAQAAAAAAAAQBdAwBmAeQALAzgKBNQgMBchNBzQgnA6gmAqQgBAAAAABQAAAAAAAAQAAAAAAABQAAAAAAAAQAAABABAAQAAAAAAAAQAAAAABAAQAAAAABAAQAlgaAjghQBIhEArhMQAMBzgJClQAAADAEgCQAKgiAQh4QAViZgChnQAXAYAbAbgACGk8QgLAKABAOQgBAOALALQAKAJAOABQAOgBAKgJQAKgLAAgOQAAgOgKgKQgKgKgOAAQgOAAgKAKgAi1k8QgKAKAAAOQAAAOAKALQALAJAOABQAOgBAJgJQAKgLAAgOQAAgOgKgKQgJgKgOAAQgPAAgKAKgAA4DFQglg+gGg1QgIg0AIgjQAlgLAdgNQAFCJAcCpQgggngYgpgAAAgnQgfgKgvgnIgCggQgDgwgLgeQAugsAwg2QAxA8ArApQgIAWgEA1QgCAiABAqQgiAGgYAAQgLAAgKgBgAgBhmQgHAIAAAJQAAAKAHAHQAGAHAKAAQAKAAAHgHQAGgHAAgKQAAgJgGgIQgHgHgKAAQgKAAgGAHg");
	this.shape_15.setTransform(31.7,32.2,0.824,0.826);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#817A66").s().p("AhDBbQgdghgBg6QAAg2AdgiQAcghArABQAugBAZAjQAYAfAAA0IAAAFIihAAQAAAsAUAYQATAYAigBQArABAngjIAFAeQgmAggzABQguAAgdgfgAgohLQgSATgEAhIB+AAQgDgggPgTQgPgUgcgBQgaABgRATg");
	this.shape_16.setTransform(152.7,54.3,0.824,0.826);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#817A66").s().p("AhjieIAZAAIAGAhQAhgmApAAQAoAAAaAcQAcAfAAA4QAAA8ggAiQgdAfgsAAQgjAAgbgLIAABdIggAFgAghh7QgQAKgSAVIAACAQAeANAfAAQAfAAAVgYQAVgZAAgvQAAgpgTgYQgRgWgcAAQgTAAgRALg");
	this.shape_17.setTransform(132.5,57.8,0.824,0.826);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#817A66").s().p("AhKBaQgeghAAg5QAAg3AegiQAdgfAtAAQAuAAAdAfQAeAiAAA3QAAA4geAiQgeAggtAAQguAAgcgggAg1hCQgSAZAAApQAAAqASAaQAUAaAhAAQAiAAATgaQATgZAAgrQAAgogTgaQgTgbgiAAQgiAAgTAbg");
	this.shape_18.setTransform(110.5,54.3,0.824,0.826);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#817A66").s().p("ABfCqIAAijIi8AAIAACjIgiAAIAAlTIAiAAIAACTIC8AAIAAiTIAiAAIAAFTg");
	this.shape_19.setTransform(85.5,49.9,0.824,0.826);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#817A66").s().p("AgVCCIAAiUIgZAAIAAgZIAZAAIAAgnQAAgWANgNQAMgNAZABIAMAAIAGAbIgRgBQgXAAAAAXIAAAlIAkAAIAEAZIgoAAIAACUg");
	this.shape_20.setTransform(156.9,17.8,0.824,0.826);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#817A66").s().p("Ag4BCQgWgZAAgpQAAgoAWgZQAWgZAiAAQAjAAAWAZQAWAZAAAoQAAApgWAZQgWAZgjAAQgiAAgWgZgAgkgvQgNASAAAdQAAAeANASQAOARAWAAQAXAAANgRQAOgRAAgfQAAgdgOgSQgOgSgWAAQgWAAgOASg");
	this.shape_21.setTransform(145.2,21.4,0.824,0.826);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#817A66").s().p("AhPChIgFgcQAKACAKAAQAOAAAJgIQAKgHAGgRIALgcIhYjnIAfgFIBIDGIBFjEIAhAAIhiEGQgMAhgRAOQgQANgaAAIgNgCg");
	this.shape_22.setTransform(128.6,22.5,0.824,0.826);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#817A66").s().p("AgcBoIAAiXIgkAAIAAgcIAkAAIAAhRIAfgFIAABWIA2AAIAFAcIg7AAIAACSQAAASAIAIQAIAIATAAQAIAAAOgCIAFAbQgOAEgTAAQg8AAAAg6g");
	this.shape_23.setTransform(112.6,15.6,0.824,0.826);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#817A66").s().p("AgPCoIAAjoIAfAAIAADogAgPh/QgIgHAAgKQAAgJAIgHQAHgHAIAAQAJAAAIAHQAGAHAAAJQAAAKgGAHQgIAHgJAAQgIAAgHgHg");
	this.shape_24.setTransform(101.1,14.8,0.824,0.826);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#817A66").s().p("AhVCAQgrgxAAhPQAAhNAsgxQArgyBFAAQA2AAAqAdIgGAjQgughgtAAQg2AAgiAoQggAoAABBQAABBAhAoQAhAoA2AAQAzAAAugjIAFAgQgtAjg7AAQhEAAgqgxg");
	this.shape_25.setTransform(84.3,14.6,0.824,0.826);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#817A68").s().p("AgHFoIAArPIAPAAIAALPg");
	this.shape_26.setTransform(181.8,36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,324,72);


(lib.green = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#289728").s().p("AnzH0IAAvnIPnAAIAAPng");
	this.shape.setTransform(50,50);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,100);


(lib.copy3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 5
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgLBHIAAhBIgwhNIAYAAIAeAxIADAFIACAHIADgHIADgGIAfgwIAXAAIgxBNIAABBg");
	this.shape.setTransform(57,41);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgnBHIAAiOIBPAAIAAAUIg4AAIAAAkIA4AAIAAAUIg4AAIAAAuIA4AAIAAAUg");
	this.shape_1.setTransform(46,41);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgkBHIAAiOIAWAAIAAB6IAzAAIAAAUg");
	this.shape_2.setTransform(36.4,41);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AglBHIAAiOIAYAAIAAB6IAzAAIAAAUg");
	this.shape_3.setTransform(27,41);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAtBKIgRglIg3AAIgRAlIgYAAIBEiTIBFCTgAgBgVIgDAHIgPAgIAnAAIgOggIgDgHIgDgJIgBAJg");
	this.shape_4.setTransform(15,40.7);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("Ag/hJIAYAAIAgBLIAFAMIACALIADgLIAFgMIAghLIAYAAIhACTg");
	this.shape_5.setTransform(2.2,41.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgnBHIAAiOIBPAAIAAAVIg4AAIAAAjIA4AAIAAAUIg4AAIAAAuIA4AAIAAAUg");
	this.shape_6.setTransform(89.1,11.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgqBHIAAiOIAjAAQAPAAAHADQAIABAFAEQAHAFAEAJQAEAHAAALQAAAKgEAJQgEAIgHAEQgFAEgIACQgHABgPAAIgEAAIgJAAIAABAgAgTgLIAGAAQATAAAGgEQAHgEAAgKQAAgMgHgFQgHgFgSABIgGAAg");
	this.shape_7.setTransform(78.8,11.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgcBFQgOgFgLgLQgLgLgGgOQgFgNgBgPQABgPAFgNQAGgNALgLQALgLAOgGQAOgFAOAAQAPAAAOAFQAOAGALALQALALAGANQAGANgBAPQABAPgGANQgGAOgLALQgLALgOAFQgOAGgPAAQgOAAgOgGgAgTgxQgKAEgHAIQgHAIgEAJQgEAKAAAKQAAAKAEAKQAEAKAHAHQAHAIAKAEQAKAEAJAAQAKAAAKgEQAJgEAIgIQAIgHADgKQAFgKAAgKQAAgKgFgKQgDgJgIgIQgIgHgJgFQgKgEgKAAQgJAAgKAEg");
	this.shape_8.setTransform(64.2,11.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AglBHIAAiOIAYAAIAAB6IAyAAIAAAUg");
	this.shape_9.setTransform(51.6,11.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgnBHIAAiOIBPAAIAAAVIg4AAIAAAjIA4AAIAAAUIg4AAIAAAuIA4AAIAAAUg");
	this.shape_10.setTransform(41.1,11.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgKBHIAAh5IgmAAIAAgVIBiAAIAAAVIgmAAIAAB5g");
	this.shape_11.setTransform(30.4,11.1);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgcgLIgHgIIgGgIIAABiIgWAAIAAiTIBaBWIAHAIIAJAJIAAhiIAVAAIAACUg");
	this.shape_12.setTransform(17.3,11.1);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAtBKIgRglIg3AAIgRAlIgYAAIBEiTIBFCTgAgBgVIgDAHIgPAgIAnAAIgOggIgDgHIgDgJIgBAJg");
	this.shape_13.setTransform(2.6,10.8);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgcgLIgHgIIgGgIIAABiIgWAAIAAiTIBaBXIAHAHIAJAKIAAhiIAVAAIAACTg");
	this.shape_14.setTransform(14.7,-18.9);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgnBHIAAiNIBPAAIAAAUIg4AAIAAAjIA4AAIAAATIg4AAIAAAuIA4AAIAAAVg");
	this.shape_15.setTransform(1.6,-18.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6,-33,108.4,87.9);


(lib.copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgRBcIAAiOIAWAAIAACOgAgThAIASgbIAVAAIgbAbg");
	this.shape.setTransform(123.7,8.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgrA7QgOgOAAgdIAAhYIAWAAIAABVQABAUAIAKQAJAJARAAQASAAAIgJQAKgKgBgUIAAhVIAYAAIAABYQAAAdgPAOQgOAOgeAAQgcAAgPgOg");
	this.shape_1.setTransform(113.2,10.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AA1BQIgSgVQgKAGgKACQgKADgKAAQgOAAgOgGQgOgGgLgKQgKgLgGgNQgGgOAAgOQAAgPAGgOQAGgOAKgKQALgLAOgFQAOgGAPAAQAPAAAOAGQAOAFAKALQALAKAGAOQAGAOAAAPQAAAOgGANQgFANgKALIAeAhgAgYg2QgJAEgIAIQgHAIgEAJQgDAKAAALQAAAVAOAQQAPAPAXAAQAFAAAGgBIALgEIgZgcIAbAAIAOAPQAHgIADgJQADgIAAgJQAAgLgEgKQgEgJgHgIQgIgIgJgEQgKgEgKAAQgKAAgKAEg");
	this.shape_2.setTransform(98.1,10.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAtBKIgRglIg3AAIgRAlIgYAAIBEiTIBFCTgAgBgVIgDAHIgPAgIAnAAIgOggIgDgHIgDgJIgBAJg");
	this.shape_3.setTransform(82.8,9.8);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgcgLIgHgHIgGgJIAABjIgWAAIAAiUIBaBXIAHAHIAJAKIAAhiIAVAAIAACTg");
	this.shape_4.setTransform(63.1,10.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAtBcIgRglIg3AAIgRAlIgYAAIBEiUIBFCUgAgBgDIgDAGIgPAhIAnAAIgOghIgDgGIgDgJIgBAJgAgNhAIASgbIAWAAIgcAbg");
	this.shape_5.setTransform(49,8.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgKBIIAAh7IgnAAIAAgTIBiAAIAAATIgmAAIAAB7g");
	this.shape_6.setTransform(37.8,10.1);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgeBDQgMgJgEgQIATgIQADAJAHAGQAHAEAKAAQAKAAAGgFQAGgGABgKQAAgMgWgKIgDgDQgXgKgJgJQgHgJgBgOQAAgSANgLQAMgKARAAQAQAAALAGQALAGAEAMIgSAJQgFgHgEgDQgGgDgHAAQgIAAgFAFQgGAEAAAJQAAAMAYAMIACABQAWAKAHAIQAIAKAAAOQAAAUgMAMQgOAMgUAAQgTAAgLgIg");
	this.shape_7.setTransform(27.6,10.2);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgnBIIAAiOIBPAAIAAATIg4AAIAAAkIA4AAIAAATIg4AAIAAAuIA4AAIAAAWg");
	this.shape_8.setTransform(17.6,10.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(10,-4,117.6,28);


(lib.copy1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAVBAIgqg5IgCAAIAAA5IgUAAIAAh/IAdAAQANAAAGABQAHACAFAEQAGAEADAIQAEAHAAAJQAAAPgIAJQgHAIgPACIAsA6gAgWgJIADAAQARAAAFgDQAFgEAAgKQAAgLgGgEQgFgEgQAAIgDAAg");
	this.shape.setTransform(80,66.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgjBAIAAh/IBHAAIAAARIgyAAIAAAhIAyAAIAAARIgyAAIAAAqIAyAAIAAASg");
	this.shape_1.setTransform(70.1,66.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgMA+QgNgEgKgJQgJgKgFgNQgFgMAAgOQAAgNAFgNQAFgMAKgJQAJgKANgFQAMgFAOABQALAAAKACQAKAEAKAGIgBAVQgJgHgKgEQgKgDgKAAQgVAAgNANQgNANAAAVQAAAVANANQANAOASAAQAMAAAKgEQAKgEAKgIIAAAXQgIAHgLACQgKAEgLAAQgOgBgMgFg");
	this.shape_2.setTransform(59,66.8);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgZgKIgGgGIgHgIIAABZIgTAAIAAiFIBRBOIAHAGIAHAJIAAhYIAUAAIAACEg");
	this.shape_3.setTransform(45.9,66.7);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAoBTIgPgiIgyAAIgPAiIgVAAIA9iFIA+CFgAgBgDIgDAGIgNAdIAjAAIgNgdIgDgGIgCgIIgBAIgAgMg6IAQgYIAUAAIgZAYg");
	this.shape_4.setTransform(33.2,64.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgNA+QgMgEgJgJQgKgKgFgNQgFgMAAgOQAAgNAFgNQAFgMAKgJQAKgKAMgFQAMgFANABQAMAAAKACQALAEAJAGIgBAVQgJgHgJgEQgKgDgMAAQgTAAgOANQgNANAAAVQAAAVANANQANAOATAAQALAAAKgEQAKgEAKgIIAAAXQgJAHgJACQgKAEgMAAQgOgBgNgFg");
	this.shape_5.setTransform(21.3,66.8);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AghBAIAAh/IAVAAIAABtIAuAAIAAASg");
	this.shape_6.setTransform(6.8,66.7);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgjBAIAAh/IBHAAIAAARIgyAAIAAAhIAyAAIAAARIgyAAIAAAqIAyAAIAAASg");
	this.shape_7.setTransform(-2.1,66.7);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AAoBDIgPghIgyAAIgPAhIgVAAIA9iFIA+CFgAgBgTIgDAHIgNAdIAjAAIgNgdIgDgHIgCgIIgBAIg");
	this.shape_8.setTransform(58.5,38.9);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAVBAIgqg5IgCAAIAAA5IgUAAIAAh/IAdAAQANAAAGABQAHACAFAEQAGAEADAIQAEAHAAAJQAAAPgIAJQgHAIgPACIAsA6gAgWgJIADAAQARAAAFgDQAFgEAAgKQAAgLgGgEQgEgEgRAAIgDAAg");
	this.shape_9.setTransform(48.9,39.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgJBAIAAhuIgjAAIAAgRIBZAAIAAARIgiAAIAABug");
	this.shape_10.setTransform(38.9,39.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgZgJIgGgIIgGgHIAABYIgTAAIAAiFIBQBOIAHAIIAHAIIAAhYIAUAAIAACFg");
	this.shape_11.setTransform(27.6,39.1);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgZA+QgNgFgKgJQgJgKgGgMQgFgMAAgOQAAgNAFgMQAGgNAJgJQAKgKANgEQAMgGANAAQAOAAANAGQAMAEAKAKQAKAKAFAMQAFANAAAMQAAANgFANQgFAMgKAKQgKAJgNAFQgMAGgOgBQgNABgMgGgAgRgrQgIADgHAHQgHAHgDAIQgEAJAAAJQAAAKAEAJQADAIAHAHQAHAHAIADQAJAEAIAAQAKAAAIgEQAJgDAGgHQAHgHAEgIQADgJAAgKQAAgJgDgJQgEgIgHgHQgGgHgJgDQgIgFgKAAQgIAAgJAFg");
	this.shape_12.setTransform(13,39.2);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgMA+QgNgEgKgJQgJgKgFgNQgFgMAAgOQAAgNAFgMQAFgNAKgKQAJgJANgFQAMgEAOgBQALAAAKADQAKAEAKAGIgBAWQgJgIgKgDQgKgFgKAAQgVAAgNAOQgNANAAAVQAAAVANANQAMAOAUAAQAKAAALgEQAKgEAKgJIAAAZQgIAFgLAEQgKACgLAAQgOABgMgGg");
	this.shape_13.setTransform(-0.7,39.2);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgbA8QgLgIgDgOIARgIQADAJAGAFQAGAEAJAAQAJAAAGgFQAFgFAAgJQAAgLgSgJIgEgCQgVgJgHgJQgHgIAAgNQAAgPALgKQAKgKARAAQAOAAAJAGQAKAGAEAKIgRAIQgDgGgFgCQgFgEgGAAQgHAAgFAFQgFAEAAAHQAAAMAVAKIADACQASAIAIAIQAGAIAAANQAAASgLAKQgLALgTAAQgQABgLgIg");
	this.shape_14.setTransform(114.1,11.6);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgjBAIAAh/IBHAAIAAARIgyAAIAAAhIAyAAIAAARIgyAAIAAAqIAyAAIAAASg");
	this.shape_15.setTransform(105.1,11.5);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AAUBAIgpg5IgDAAIAAA5IgTAAIAAh/IAdAAQANAAAGABQAHACAFAEQAGAEADAIQAEAHgBAJQABAPgIAJQgIAIgOACIAsA6gAgXgJIAFAAQAQAAAEgDQAGgEAAgKQAAgLgGgEQgFgEgPAAIgFAAg");
	this.shape_16.setTransform(96.4,11.5);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgZA/QgNgGgKgKQgJgJgGgMQgFgMAAgOQAAgNAFgMQAGgMAJgKQAKgKANgEQAMgFANgBQAOABANAFQAMAEAKAKQAKAKAFAMQAFAMAAANQAAANgFANQgFAMgKAJQgKAKgNAGQgMAEgOAAQgNAAgMgEgAgRgrQgIADgHAGQgHAIgDAJQgEAIAAAJQAAAJAEAKQADAIAHAHQAHAHAIAEQAJADAIAAQAKAAAIgDQAJgEAGgHQAHgHAEgIQADgKAAgJQAAgJgDgIQgEgJgHgIQgGgGgJgDQgIgEgKgBQgIABgJAEg");
	this.shape_17.setTransform(83.1,11.6);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgZBAIgcAAIAAh/IAcAAQAaAAALACQALADAJAHQALAIAGAOQAFANABAQQgBARgFANQgGAOgLAIQgJAHgLADQgKACgWAAgAghAtIASAAQAPAAAFgCQAIgCAFgEQAIgGADgKQAEgJgBgMQABgLgEgKQgDgJgIgGQgGgFgHgCQgHgCgPAAIgIAAIgIAAg");
	this.shape_18.setTransform(69.5,11.5);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AAoBDIgPghIgyAAIgPAhIgVAAIA9iFIA+CFgAgBgTIgDAHIgNAcIAjAAIgNgcIgDgHIgCgIIgBAIg");
	this.shape_19.setTransform(57.1,11.3);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("Ag4hCIAVAAIAdBEIAFALIABAJIADgKIAEgKIAdhEIAWAAIg6CFg");
	this.shape_20.setTransform(46.1,11.8);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgZA/QgNgGgKgKQgJgJgGgMQgFgMAAgOQAAgNAFgMQAGgMAJgKQAKgKANgEQAMgFANgBQAOABANAFQAMAEAKAKQAKAKAFAMQAFAMAAANQAAANgFANQgFAMgKAJQgKAKgNAGQgMAEgOAAQgNAAgMgEgAgRgrQgIADgHAGQgHAIgDAJQgEAIAAAJQAAAJAEAKQADAIAHAHQAHAHAIAEQAJADAIAAQAKAAAIgDQAJgEAGgHQAHgHAEgIQADgKAAgJQAAgJgDgIQgEgJgHgIQgGgGgJgDQgIgEgKgBQgIABgJAEg");
	this.shape_21.setTransform(33.2,11.6);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgZgKIgGgHIgHgHIAABYIgSAAIAAiEIBQBNIAHAHIAHAJIAAhYIAUAAIAACEg");
	this.shape_22.setTransform(18.7,11.5);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgZgKIgGgHIgHgHIAABYIgSAAIAAiEIBQBNIAHAHIAHAJIAAhYIAUAAIAACEg");
	this.shape_23.setTransform(4.8,11.5);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgKBAIAAh/IAVAAIAAB/g");
	this.shape_24.setTransform(-4.6,11.5);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgbA8QgLgHgDgPIARgHQADAIAGAEQAGAFAJAAQAJAAAGgFQAFgFABgJQgBgLgSgJIgEgCQgVgJgHgJQgHgIAAgMQAAgQALgKQAKgJARAAQAOgBAJAGQAKAFAEAKIgRAJQgDgGgFgDQgFgCgFAAQgIgBgFAFQgFAEAAAHQAAAMAVAKIADABQATAJAGAIQAIAIgBAMQAAATgLAKQgLAMgTAAQgQAAgLgIg");
	this.shape_25.setTransform(114,-16);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgZA+QgNgFgKgKQgJgJgGgMQgFgMAAgOQAAgNAFgMQAGgMAJgKQAKgJANgGQAMgEANAAQAOAAANAEQAMAGAKAJQAKAKAFAMQAFANAAAMQAAAOgFAMQgFAMgKAJQgKAKgNAFQgMAFgOABQgNgBgMgFgAgRgsQgIAEgHAGQgHAHgDAJQgEAJAAAJQAAAKAEAIQADAJAHAHQAHAHAIADQAJAEAIAAQAKAAAIgEQAJgDAGgHQAHgHAEgJQADgIAAgKQAAgJgDgJQgEgJgHgHQgGgGgJgEQgIgDgKAAQgIAAgJADg");
	this.shape_26.setTransform(101.7,-16);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgJBAIAAhuIgjAAIAAgRIBZAAIAAARIgiAAIAABug");
	this.shape_27.setTransform(89.9,-16.1);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgZgKIgHgGIgFgIIAABZIgUAAIAAiFIBRBOIAHAGIAHAJIAAhYIATAAIAACEg");
	this.shape_28.setTransform(78.6,-16.1);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgjBAIAAh/IBHAAIAAARIgyAAIAAAhIAyAAIAAARIgyAAIAAAqIAyAAIAAASg");
	this.shape_29.setTransform(67.3,-16.1);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgJBAIAAh/IAUAAIAAB/g");
	this.shape_30.setTransform(60.2,-16.1);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AghAAIgDgHIgDgIIgBAIIgCAIIgNBAIgTAAIAeiFIAmBQIACAGIAEALIAGgOIABgDIAmhQIAeCFIgTAAIgOhAIgCgHIgBgJIgCAIIgDAIIgiBEg");
	this.shape_31.setTransform(50.4,-16.1);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AAoBDIgPghIgyAAIgPAhIgVAAIA9iFIA+CFgAgBgSIgDAGIgNAdIAjAAIgNgdIgDgGIgCgIIgBAIg");
	this.shape_32.setTransform(37.1,-16.3);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AgJBAIAAhuIgjAAIAAgRIBZAAIAAARIgiAAIAABug");
	this.shape_33.setTransform(27.1,-16.1);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AAoBDIgPghIgyAAIgPAhIgVAAIA9iFIA+CFgAgBgSIgDAGIgNAdIAjAAIgNgdIgDgGIgCgIIgBAIg");
	this.shape_34.setTransform(17.1,-16.3);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AAUBAIgqg5IgCAAIAAA5IgTAAIAAh/IAdAAQANAAAGABQAHACAFAEQAGAEADAIQADAHAAAJQAAAPgHAJQgIAIgOACIAsA6gAgXgJIAFAAQAQAAAFgDQAFgEAAgKQAAgLgGgEQgEgEgQAAIgFAAg");
	this.shape_35.setTransform(7.4,-16.1);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgJBAIAAhuIgjAAIAAgRIBZAAIAAARIgiAAIAABug");
	this.shape_36.setTransform(-2.6,-16.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.1,-29,134.9,108.4);


(lib.copy_end = function(mode,startPosition,loop) {
if (loop == null) { loop = false; }	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgHAIIAAgPIAQAAIAAAPg");
	this.shape.setTransform(116.9,80.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgYAyIAAgOIAEAAQAEABADgCQABgCACgEIAEgLIgZhCIAPAAIAQAwIAQgwIAQAAIggBTIgBAGIgCADQgDADgFABIgHACg");
	this.shape_1.setTransform(111.9,79.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgNAhQgHgEgFgHQgEgJAAgNQAAgKAEgJQADgHAHgFQAHgEAIgBQAKABAGAEQAHAFAEAHQADAHAAALIAAAFIgtAAQAAAJAFAGQAEAFAIAAQAGAAAEgCQAEgBADgFIAJAJIgHAHQgEACgEABQgFACgGAAQgIAAgHgEgAAQgFIAAgFIgCgEQgCgFgDgCQgEgDgFABQgEgBgEADQgDACgCAFIgBAEIgBAFIAfAAIAAAAg");
	this.shape_2.setTransform(105,77.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AAFAyQgFAAgFgDQgEgDgCgEQgCgFAAgFIAAhPIANAAIAABOQAAAEACADQACACAEAAIAGAAIAAAMg");
	this.shape_3.setTransform(99.6,76.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AAFAyQgFAAgEgDQgFgDgCgEQgCgFAAgFIAAhPIANAAIAABOQAAAEACADQACACAEAAIAGAAIAAAMg");
	this.shape_4.setTransform(95.4,76.4);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgOAiQgFgBgDgDIgEgHQgCgEAAgFQAAgJAGgFQAHgEAMgBIASAAIAAgFQAAgHgEgDQgEgDgHAAQgGAAgDABQgEACgDAEIgJgJQAFgGAGgCQAGgDAIAAQAOAAAIAHQAHAGAAAMIAAAuIgOAAIAAgGQgEAEgEABQgFACgFABQgHgBgEgCgAgLAHQgDADAAAEQAAAFADADQADADAHgBIAGgBQAEAAACgCQACgCABgDIABgGIAAgGIgQAAQgGAAgEADg");
	this.shape_5.setTransform(89.2,77.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgFAyIghhjIAQAAIAWBIIAXhIIAQAAIghBjg");
	this.shape_6.setTransform(82,76.4);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgNAhQgHgEgFgHQgEgJAAgNQAAgKAEgJQADgHAHgFQAHgEAIgBQAKABAGAEQAHAFAEAHQADAHAAALIAAAFIgtAAQAAAJAFAGQAEAFAIAAQAGAAAEgCQAEgBADgFIAJAJIgHAHQgEACgEABQgFACgGAAQgIAAgHgEgAAQgFIAAgFIgCgEQgCgFgDgCQgEgDgFABQgEgBgEADQgDACgCAFIgBAEIgBAFIAfAAIAAAAg");
	this.shape_7.setTransform(71.3,77.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgcAyIAAhiIAOAAIAAAHQAEgEAFgCQAEgCAEAAQAGAAAEACQAFABADADQAEAEABAFQACAFABAFIAAALIAAALQgBAFgCAFQgBAFgEADQgDADgFACQgEACgGAAQgEAAgEgCQgFgCgEgFIAAAkgAgIghQgEADgBAGIgBALIABAMQABAEAEAEQADADAFAAQAGAAAEgDQACgEABgEIABgMIgBgLQgBgGgCgDQgEgDgGAAQgFAAgDADg");
	this.shape_8.setTransform(64,79.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AgMAiQgFgDgDgDQgFgGgCgGQgCgHAAgJQAAgIACgHQACgHAFgFQADgEAFgCQAGgCAGgBQAHABAFACQAGACADAEQAFAFACAHQACAHgBAIQABAJgCAHQgCAGgFAGQgDADgGADQgFADgHAAQgGAAgGgDgAgFgWIgFADQgDAEgBAFQgBAFABAFQgBAGABAFQABAFADAEIAFACIAFABIAGgBIAEgCQADgEABgFIABgLIgBgKQgBgFgDgEIgEgDIgGAAIgFAAg");
	this.shape_9.setTransform(56.4,77.9);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AAGAyQgHAAgDgDQgFgDgCgEQgCgFAAgFIAAhPIANAAIAABOQAAAEACADQABACAFAAIAGAAIAAAMg");
	this.shape_10.setTransform(51,76.4);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AgNAhQgHgEgFgHQgEgJAAgNQAAgKAEgJQADgHAHgFQAHgEAIgBQAKABAGAEQAHAFAEAHQADAHAAALIAAAFIgtAAQAAAJAFAGQAEAFAIAAQAGAAAEgCQAEgBADgFIAJAJIgHAHQgEACgEABQgFACgGAAQgIAAgHgEgAAQgFIAAgFIgCgEQgCgFgDgCQgEgDgFABQgEgBgEADQgDACgCAFIgBAEIgBAFIAfAAIAAAAg");
	this.shape_11.setTransform(44.9,77.9);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("AAJAuQgGAAgDgDQgFgDgCgEQgCgFAAgFIAAgmIgIAAIAAgLIAIAAIAAgWIAOAAIAAAWIANAAIAAALIgNAAIAAAlQAAAEACACQABADAEAAIAGAAIAAAMg");
	this.shape_12.setTransform(38.9,76.8);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AAOAkIAAgrQAAgHgEgEQgEgEgGAAQgFAAgEAEQgEAEgBAHIAAArIgOAAIAAhGIAOAAIAAAHQAEgEAFgCQAFgCAEAAQAGAAAEACQAEABAEAEQAEADABAGQACAEAAAHIAAAsg");
	this.shape_13.setTransform(32.8,77.8);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#000000").s().p("AAbAyIgHgUIgnAAIgHAUIgQAAIAlhjIALAAIAlBjgAAPARIgPgrIgOArIAdAAg");
	this.shape_14.setTransform(24.6,76.4);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("AAOAkIAAgrQAAgHgEgEQgEgEgGAAQgFAAgEAEQgEAEgBAHIAAArIgOAAIAAhGIAOAAIAAAHQAEgEAFgCQAFgCAEAAQAGAAAEACQAEABAEAEQAEADABAGQACAEAAAHIAAAsg");
	this.shape_15.setTransform(13.4,77.8);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000000").s().p("AgNAhQgHgEgFgHQgEgJAAgNQAAgKAEgJQADgHAHgFQAHgEAIgBQAKABAGAEQAHAFAEAHQADAHAAALIAAAFIgtAAQAAAJAFAGQAEAFAIAAQAGAAAEgCQAEgBADgFIAJAJIgHAHQgEACgEABQgFACgGAAQgIAAgHgEgAAQgFIAAgFIgCgEQgCgFgDgCQgEgDgFABQgEgBgEADQgDACgCAFIgBAEIgBAFIAfAAIAAAAg");
	this.shape_16.setTransform(5.8,77.9);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AgMA1IAAhGIANAAIAABGgAgMgeIAKgWIAPAAIgPAWg");
	this.shape_17.setTransform(86.2,58.1);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#000000").s().p("AgNAiQgEgBgDgDQgEgEgCgFQgCgFAAgGIAAgtIAPAAIAAAqQAAAIAEAFQAEADAFAAQAGAAAEgDQAEgFABgIIAAgqIAOAAIAABGIgOAAIAAgHQgEAEgFACQgFACgEAAQgFAAgFgCg");
	this.shape_18.setTransform(79.9,60);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AAPAyIAAgkQgEAFgEACQgFACgFAAQgFAAgEgCQgFgCgDgDQgEgDgCgFIgCgKIAAgLIAAgLIACgKQACgFAEgEQADgDAFgBQAEgCAGAAQAEAAAFACQAEACAEAEIAAgHIAOAAIAABigAgJghQgDADgBAGQgBAFABAGQgBAHABAFQABAEADAEQAEADAFAAQAGAAADgDQAEgEABgEIABgMIgBgLQgBgGgEgDQgDgDgGAAQgFAAgEADg");
	this.shape_19.setTransform(72.2,61.3);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#000000").s().p("AgOAjQgFgCgDgDIgEgHQgCgEAAgEQAAgKAGgFQAHgFAMAAIASAAIAAgFQAAgHgEgDQgEgDgHAAQgGAAgDACQgEABgDADIgJgIQAFgGAGgCQAGgCAIAAQAOAAAIAGQAHAGAAAMIAAAvIgOAAIAAgHQgEAEgEACQgFABgFAAQgHAAgEgBgAgLAHQgDADAAAFQAAAEADADQADACAHABIAGgBQAEgBACgDQACgBABgDIABgGIAAgGIgQAAQgGAAgEADg");
	this.shape_20.setTransform(64.7,59.9);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#000000").s().p("AgYAkIAAhGIAOAAIAAAIQADgEAFgCQAEgCAGgBQAFAAAEACQAEACAEADIgLAKIgFgDIgFgBQgFAAgEAEQgEAFgBAHIAAAqg");
	this.shape_21.setTransform(55.8,59.9);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AgNAhQgHgDgFgJQgEgHAAgOQAAgLAEgHQADgJAHgEQAHgEAIAAQAKAAAGAEQAHAEAEAIQADAIAAAKIAAAFIgtAAQAAAKAFAEQAEAGAIAAQAGAAAEgCQAEgCADgDIAJAIIgHAHQgEACgEABQgFACgGgBQgIAAgHgDgAAQgFIAAgFIgCgFQgCgEgDgCQgEgDgFAAQgEAAgEADQgDACgCAEIgBAFIgBAFIAfAAIAAAAg");
	this.shape_22.setTransform(48.6,59.9);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#000000").s().p("AgKAhQgHgEgFgIQgEgIgBgNQABgMAEgIQAFgIAHgEQAHgDAHAAQAHAAAGACQAGADAFAEIgKAKIgHgFQgDgCgEAAQgEAAgCACQgEABgCADIgDAIIgBAJIABAKIADAHQACADAEACQACACAEAAQAEAAADgCIAHgFIAKAJQgFAFgGADQgGADgHgBQgHAAgHgDg");
	this.shape_23.setTransform(41.7,59.9);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#000000").s().p("AAOAkIAAgqQAAgIgEgFQgEgDgGAAQgFAAgEAEQgEADgBAJIAAAqIgOAAIAAhGIAOAAIAAAHQAEgEAFgCQAFgCAEAAQAGAAAEACQAEABAEADQAEAFABAEQACAGAAAFIAAAtg");
	this.shape_24.setTransform(34.5,59.9);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#000000").s().p("AgOA0QgFgCgDgDIgEgHQgCgEAAgEQAAgJAGgGQAHgFAMgBIASAAIAAgFQAAgGgEgDQgEgDgHAAQgGAAgDACQgEABgDADIgJgIQAFgGAGgCQAGgCAIAAQAOAAAIAGQAHAGAAALIAAAwIgOAAIAAgHQgEAEgEACQgFACgFAAQgHAAgEgCgAgLAYQgDADAAAFQAAAEADADQADADAHAAIAGgBQAEgBACgCQACgCABgDIABgGIAAgGIgQAAQgGAAgEADgAgFgeIAJgXIAQAAIgPAXg");
	this.shape_25.setTransform(26.7,58.2);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#000000").s().p("AgKAhQgHgEgFgIQgEgIgBgNQABgMAEgIQAFgIAHgEQAHgDAHAAQAHAAAGACQAGADAFAEIgKAKIgHgFQgDgCgEAAQgEAAgCACQgEABgCADIgDAIIgBAJIABAKIADAHQACADAEACQACACAEAAQAEAAADgCIAHgFIAKAJQgFAFgGADQgGADgHgBQgHAAgHgDg");
	this.shape_26.setTransform(20.2,59.9);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#000000").s().p("AAGAyQgHAAgDgDQgFgDgCgEQgCgFAAgFIAAhPIANAAIAABOQAAAEACADQABACAFAAIAGAAIAAAMg");
	this.shape_27.setTransform(11.9,58.5);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#000000").s().p("AgNAhQgHgDgFgJQgEgHAAgOQAAgLAEgHQADgJAHgEQAHgEAIAAQAKAAAGAEQAHAEAEAIQADAIAAAKIAAAFIgtAAQAAAKAFAEQAEAGAIAAQAGAAAEgCQAEgCADgDIAJAIIgHAHQgEACgEABQgFACgGgBQgIAAgHgDgAAQgFIAAgFIgCgFQgCgEgDgCQgEgDgFAAQgEAAgEADQgDACgCAEIgBAFIgBAFIAfAAIAAAAg");
	this.shape_28.setTransform(5.8,59.9);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#000000").s().p("AgOAiQgFgBgDgDIgEgHQgCgEAAgFQAAgIAGgGQAHgEAMgBIASAAIAAgFQAAgHgEgDQgEgDgHAAQgGAAgDABQgEACgDAEIgJgJQAFgGAGgCQAGgCAIAAQAOgBAIAHQAHAGAAAMIAAAvIgOAAIAAgHQgEAEgEABQgFADgFAAQgHAAgEgDgAgLAHQgDADAAAEQAAAFADADQADACAHAAIAGgBQAEAAACgCQACgCABgDIABgGIAAgGIgQAAQgGAAgEADg");
	this.shape_29.setTransform(115.7,42);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#000000").s().p("AgYAkIAAhGIAOAAIAAAIQADgEAFgDQAEgBAGgBQAFAAAEABQAEACAEAEIgLAKIgFgDIgFgBQgFAAgEAEQgEAFgBAHIAAAqg");
	this.shape_30.setTransform(109.9,41.9);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#000000").s().p("AAKAuQgHAAgEgDQgEgDgCgEQgCgFAAgFIAAgmIgIAAIAAgLIAIAAIAAgWIAOAAIAAAWIANAAIAAALIgNAAIAAAlQgBAEACACQACADAEAAIAGAAIAAAMg");
	this.shape_31.setTransform(104,40.9);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#000000").s().p("AAOAkIAAgrQAAgHgEgEQgEgEgGAAQgFAAgEAEQgEAEgBAHIAAArIgOAAIAAhGIAOAAIAAAHQAEgEAFgCQAFgCAEAAQAGAAAEACQAEACAEADQAEADABAGQACAFAAAGIAAAsg");
	this.shape_32.setTransform(97.9,41.9);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#000000").s().p("AgMAiQgFgDgDgDQgFgGgCgGQgCgHAAgJQAAgIACgHQACgHAFgFQADgDAFgDQAGgCAGAAQAHAAAFACQAGADADADQAFAFACAHQACAHgBAIQABAJgCAHQgCAGgFAGQgDADgGADQgFADgHAAQgGAAgGgDgAgFgWIgFADQgDAEgBAFQgBAFABAFQgBAGABAFQABAFADAEIAFACIAFABIAGgBIAEgCQADgEABgFIABgLIgBgKQgBgFgDgEIgEgDIgGgBIgFABg");
	this.shape_33.setTransform(90.4,42);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#000000").s().p("AgKAhQgHgEgFgIQgEgIgBgNQABgNAEgHQAFgIAHgEQAHgDAHAAQAHAAAGACQAGADAFAFIgKAJIgHgFQgDgBgEgBQgEABgCABQgEABgCAEIgDAGIgBAKIABALIADAHQACACAEACQACACAEgBQAEABADgCIAHgFIAKAKQgFAFgGACQgGADgHAAQgHAAgHgEg");
	this.shape_34.setTransform(83.5,42);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#000000").s().p("AgPAiQgHgCgHgGIAKgJQAEAEAFABIAKACQAHAAAEgCQAEgDABgFQAAgDgDgCQgCgDgFAAIgKgBQgKgBgGgEQgFgFAAgJQAAgHADgEQAEgFAGgCQAGgDAGAAQAIAAAHACQAHABAFAEIgJAKQgEgDgEgBQgFgCgFABQgFgBgDADQgEADAAAEQAAADADACQACACAFABIAKABQALAAAFAFQAGAEAAAKQAAAHgEAFQgEAFgHADQgGADgJAAQgIAAgHgDg");
	this.shape_35.setTransform(73.5,42);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#000000").s().p("AgNAhQgHgDgFgJQgEgIAAgNQAAgLAEgIQADgHAHgFQAHgEAIAAQAKAAAGAEQAHAEAEAIQADAHAAALIAAAFIgtAAQAAAJAFAGQAEAFAIAAQAGAAAEgCQAEgCADgEIAJAJIgHAGQgEADgEABQgFACgGAAQgIAAgHgEgAAQgFIAAgFIgCgEQgCgEgDgDQgEgDgFABQgEgBgEADQgDADgCAEIgBAEIgBAFIAfAAIAAAAg");
	this.shape_36.setTransform(66.5,42);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#000000").s().p("AgYAkIAAhGIAOAAIAAAIQADgEAFgDQAEgBAGgBQAFAAAEABQAEACAEAEIgLAKIgFgDIgFgBQgFAAgEAEQgEAFgBAHIAAAqg");
	this.shape_37.setTransform(60.4,41.9);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#000000").s().p("AgMAiQgFgDgDgDQgFgGgCgGQgCgHAAgJQAAgIACgHQACgHAFgFQADgDAFgDQAGgCAGAAQAHAAAFACQAGADADADQAFAFACAHQACAHgBAIQABAJgCAHQgCAGgFAGQgDADgGADQgFADgHAAQgGAAgGgDgAgFgWIgFADQgDAEgBAFQgBAFABAFQgBAGABAFQABAFADAEIAFACIAFABIAGgBIAEgCQADgEABgFIABgLIgBgKQgBgFgDgEIgEgDIgGgBIgFABg");
	this.shape_38.setTransform(53.2,42);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#000000").s().p("AgMAwQgFgBgDgDQgEgEgCgFIgCgKIAAgLIAAgLIACgKQACgFAEgDQADgDAFgCQAEgCAFAAQAFAAAFACQAEACAEAEIAAgjIAOAAIAABiIgOAAIAAgHQgEAEgEACQgFACgEAAQgGAAgEgCgAgJgGQgDAEgBAEQgBAFABAHQgBAGABAFQABAGADADQAEADAFAAQAGAAADgDQAEgDABgGIABgLIgBgMQgBgEgEgEQgDgDgGAAQgFAAgEADg");
	this.shape_39.setTransform(45.6,40.6);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#000000").s().p("AgOAiQgFgBgDgDIgEgHQgCgEAAgFQAAgIAGgGQAHgEAMgBIASAAIAAgFQAAgHgEgDQgEgDgHAAQgGAAgDABQgEACgDAEIgJgJQAFgGAGgCQAGgCAIAAQAOgBAIAHQAHAGAAAMIAAAvIgOAAIAAgHQgEAEgEABQgFADgFAAQgHAAgEgDgAgLAHQgDADAAAEQAAAFADADQADACAHAAIAGgBQAEAAACgCQACgCABgDIABgGIAAgGIgQAAQgGAAgEADg");
	this.shape_40.setTransform(38.2,42);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#000000").s().p("AgFAkIgahGIAQAAIAPAwIAQgwIAQAAIgaBGg");
	this.shape_41.setTransform(31.6,42);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#000000").s().p("AgMAiQgFgDgDgDQgFgGgCgGQgCgHAAgJQAAgIACgHQACgHAFgFQADgDAFgDQAGgCAGAAQAHAAAFACQAGADADADQAFAFACAHQACAHgBAIQABAJgCAHQgCAGgFAGQgDADgGADQgFADgHAAQgGAAgGgDgAgFgWIgFADQgDAEgBAFQgBAFABAFQgBAGABAFQABAFADAEIAFACIAFABIAGgBIAEgCQADgEABgFIABgLIgBgKQgBgFgDgEIgEgDIgGgBIgFABg");
	this.shape_42.setTransform(24.8,42);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#000000").s().p("AAOAkIAAgrQAAgHgEgEQgEgEgGAAQgFAAgEAEQgEAEgBAHIAAArIgOAAIAAhGIAOAAIAAAHQAEgEAFgCQAFgCAEAAQAGAAAEACQAEACAEADQAEADABAGQACAFAAAGIAAAsg");
	this.shape_43.setTransform(17.3,41.9);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#000000").s().p("AAOAkIAAgrQAAgHgEgEQgEgEgGAAQgFAAgEAEQgEAEgBAHIAAArIgOAAIAAhGIAOAAIAAAHQAEgEAFgCQAFgCAEAAQAGAAAEACQAEACAEADQAEADABAGQACAFAAAGIAAAsg");
	this.shape_44.setTransform(9.5,41.9);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#000000").s().p("AgGAyIAAhGIANAAIAABGgAgHgiIAAgPIAOAAIAAAPg");
	this.shape_45.setTransform(3.9,40.5);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#000000").s().p("AgPAiQgHgCgHgGIAKgJQAEAEAFACIAKABQAHAAAEgCQAEgDABgEQAAgEgDgDQgCgCgFAAIgKgBQgKgBgGgEQgFgFAAgIQAAgHADgGQAEgEAGgDQAGgDAGAAQAIAAAHACQAHACAFAEIgJAKQgEgDgEgBQgFgCgFAAQgFAAgDADQgEACAAAEQAAAEADACQACACAFABIAKABQALABAFAEQAGAFAAAJQAAAHgEAFQgEAFgHADQgGADgJgBQgIAAgHgCg");
	this.shape_46.setTransform(95.6,24);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#000000").s().p("AgMAiQgFgDgDgDQgFgGgCgGQgCgHAAgJQAAgIACgHQACgHAFgFQADgEAFgCQAGgCAGgBQAHABAFACQAGACADAEQAFAFACAHQACAHgBAIQABAJgCAHQgCAGgFAGQgDADgGADQgFADgHgBQgGABgGgDgAgFgVIgFACQgDAEgBAFQgBAFABAFQgBAGABAFQABAFADADIAFAEIAFABIAGgBIAEgEQADgDABgFIABgLIgBgKQgBgFgDgEIgEgCIgGgBIgFABg");
	this.shape_47.setTransform(88.7,24);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#000000").s().p("AAJAuQgGAAgEgDQgEgDgCgEQgCgFAAgFIAAgmIgIAAIAAgLIAIAAIAAgWIAOAAIAAAWIANAAIAAALIgNAAIAAAlQAAAEACACQABADAEAAIAGAAIAAAMg");
	this.shape_48.setTransform(82.6,23);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#000000").s().p("AAOAkIAAgqQAAgIgEgFQgEgDgGAAQgFAAgEAEQgEADgBAJIAAAqIgOAAIAAhGIAOAAIAAAHQAEgEAFgCQAFgCAEAAQAGAAAEACQAEABAEADQAEAFABAEQACAGAAAGIAAAsg");
	this.shape_49.setTransform(76.6,24);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#000000").s().p("AgNAhQgHgEgFgHQgEgIAAgOQAAgKAEgJQADgIAHgEQAHgEAIgBQAKABAGAEQAHAEAEAIQADAIAAAKIAAAFIgtAAQAAAKAFAEQAEAGAIAAQAGAAAEgCQAEgCADgEIAJAJIgHAHQgEACgEABQgFACgGgBQgIABgHgEgAAQgFIAAgFIgCgFQgCgEgDgCQgEgDgFAAQgEAAgEADQgDACgCAEIgBAFIgBAFIAfAAIAAAAg");
	this.shape_50.setTransform(69,24);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#000000").s().p("AgGAyIAAhGIANAAIAABGgAgGgiIAAgPIANAAIAAAPg");
	this.shape_51.setTransform(63.6,22.6);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#000000").s().p("AAkAkIAAgqQAAgIgEgFQgEgDgGAAQgEAAgDABQgEACgCAEQgCADAAAFIAAArIgNAAIAAgqQAAgIgEgFQgEgDgGAAQgHAAgEAEQgEADAAAJIAAAqIgOAAIAAhGIAOAAIAAAHQADgDAFgCQAFgDAFAAQAHAAAFADQAFADADAFQAEgFAFgDQAGgDAHAAQAFAAAFACQAFABADADQAEAFACAEQABAGAAAGIAAAsg");
	this.shape_52.setTransform(55.8,24);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#000000").s().p("AgOAiQgFgBgDgDIgEgHQgCgEAAgEQAAgKAGgFQAHgFAMAAIASAAIAAgFQAAgGgEgEQgEgDgHAAQgGAAgDACQgEABgDADIgJgIQAFgGAGgCQAGgCAIgBQAOABAIAGQAHAGAAAMIAAAuIgOAAIAAgGQgEAEgEABQgFACgFAAQgHAAgEgCgAgLAHQgDADAAAFQAAAEADADQADACAHABIAGgBQAEgBACgDQACgBABgDIABgGIAAgGIgQAAQgGAAgEADg");
	this.shape_53.setTransform(45.9,24);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#000000").s().p("AAJAuQgGAAgDgDQgFgDgCgEQgCgFAAgFIAAgmIgIAAIAAgLIAIAAIAAgWIAOAAIAAAWIANAAIAAALIgNAAIAAAlQAAAEACACQABADAEAAIAGAAIAAAMg");
	this.shape_54.setTransform(40.1,23);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#000000").s().p("AgOAiQgFgBgDgDIgEgHQgCgEAAgEQAAgKAGgFQAHgFAMAAIASAAIAAgFQAAgGgEgEQgEgDgHAAQgGAAgDACQgEABgDADIgJgIQAFgGAGgCQAGgCAIgBQAOABAIAGQAHAGAAAMIAAAuIgOAAIAAgGQgEAEgEABQgFACgFAAQgHAAgEgCgAgLAHQgDADAAAFQAAAEADADQADACAHABIAGgBQAEgBACgDQACgBABgDIABgGIAAgGIgQAAQgGAAgEADg");
	this.shape_55.setTransform(34.1,24);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#000000").s().p("AgYAkIAAhGIAOAAIAAAIQADgEAFgCQAEgCAGgBQAFAAAEACQAEACAEADIgLALIgFgEIgFgBQgFAAgEAEQgEAEgBAIIAAAqg");
	this.shape_56.setTransform(28.3,24);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#000000").s().p("AAKAuQgHAAgDgDQgFgDgCgEQgCgFAAgFIAAgmIgIAAIAAgLIAIAAIAAgWIANAAIAAAWIAOAAIAAALIgOAAIAAAlQAAAEADACQABADAEAAIAGAAIAAAMg");
	this.shape_57.setTransform(22.4,23);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#000000").s().p("AgNAhQgHgEgFgHQgEgIAAgOQAAgKAEgJQADgIAHgEQAHgEAIgBQAKABAGAEQAHAEAEAIQADAIAAAKIAAAFIgtAAQAAAKAFAEQAEAGAIAAQAGAAAEgCQAEgCADgEIAJAJIgHAHQgEACgEABQgFACgGgBQgIABgHgEgAAQgFIAAgFIgCgFQgCgEgDgCQgEgDgFAAQgEAAgEADQgDACgCAEIgBAFIgBAFIAfAAIAAAAg");
	this.shape_58.setTransform(13.3,24);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#000000").s().p("AgNAwQgEgBgDgDQgDgEgCgFIgCgKIgBgLIABgLIACgKQACgFADgDQADgDAEgCQAFgCAFAAQAFAAAFACQAEACAEAEIAAgjIAOAAIAABiIgOAAIAAgHQgEAEgEACQgFACgFAAQgFAAgFgCgAgIgGQgDAEgCAEQgBAFAAAHQAAAGABAFQACAGADADQADADAFAAQAHAAADgDQADgDABgGIABgLIgBgMQgBgEgDgEQgDgDgHAAQgFAAgDADg");
	this.shape_59.setTransform(5.7,22.6);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#000000").s().p("AgPAjQgHgDgHgGIAKgJQAEAEAFABIAKACQAHAAAEgCQAEgDABgFQAAgDgDgCQgCgCgFgBIgKgBQgKgBgGgEQgFgFAAgJQAAgGADgFQAEgFAGgCQAGgDAGAAQAIAAAHACQAHABAFAFIgJAJQgEgDgEgBQgFgBgFgBQgFABgDACQgEADAAAEQAAADADACQACACAFABIAKABQALAAAFAFQAGAEAAAKQAAAHgEAFQgEAGgHACQgGACgJABQgIAAgHgCg");
	this.shape_60.setTransform(54.3,6.1);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#000000").s().p("AgNAhQgHgDgFgJQgEgHAAgOQAAgLAEgHQADgJAHgEQAHgEAIAAQAKAAAGAEQAHAEAEAIQADAIAAAKIAAAFIgtAAQAAAJAFAGQAEAFAIAAQAGAAAEgCQAEgBADgEIAJAIIgHAGQgEADgEABQgFABgGABQgIgBgHgDgAAQgFIAAgFIgCgEQgCgEgDgDQgEgCgFgBQgEABgEACQgDADgCAEIgBAEIgBAFIAfAAIAAAAg");
	this.shape_61.setTransform(47.3,6.1);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#000000").s().p("AAOAkIAAgrQAAgHgEgFQgEgDgGAAQgFAAgEAEQgEAEgBAHIAAArIgOAAIAAhGIAOAAIAAAHQAEgEAFgCQAFgCAEAAQAGAAAEACQAEACAEADQAEAEABAFQACAFAAAFIAAAtg");
	this.shape_62.setTransform(39.8,6);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#000000").s().p("AgMAiQgFgCgDgEQgFgGgCgGQgCgHAAgJQAAgIACgHQACgGAFgGQADgDAFgDQAGgCAGAAQAHAAAFACQAGADADADQAFAGACAGQACAHgBAIQABAJgCAHQgCAGgFAGQgDAEgGACQgFACgHABQgGgBgGgCgAgFgWIgFAEQgDADgBAFQgBAFABAFQgBAGABAFQABAFADAEIAFACIAFABIAGgBIAEgCQADgEABgFIABgLIgBgKQgBgFgDgDIgEgEIgGgBIgFABg");
	this.shape_63.setTransform(32.3,6.1);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#000000").s().p("AgGAyIAAhGIANAAIAABGgAgGgiIAAgPIAOAAIAAAPg");
	this.shape_64.setTransform(26.9,4.6);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#000000").s().p("AgKAhQgHgEgFgIQgEgIgBgNQABgNAEgHQAFgIAHgEQAHgEAHABQAHAAAGACQAGADAFAFIgKAJIgHgFQgDgBgEgBQgEABgCABQgEACgCADIgDAHIgBAJIABALIADAHQACADAEABQACABAEAAQAEAAADgBIAHgFIAKAKQgFAFgGACQgGACgHABQgHgBgHgDg");
	this.shape_65.setTransform(21.9,6.1);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#000000").s().p("AgcAyIAAhiIAOAAIAAAHQAEgEAEgCQAFgCAEAAQAGAAAFACQAEABADADQADAEACAFQACAFAAAFIABALIgBALQAAAFgCAFQgCAFgDADQgDADgEACQgFACgGAAQgEAAgFgCQgEgCgEgFIAAAkgAgJghQgDADgBAGIgBALIABAMQABAEADAEQADADAGAAQAGAAADgDQADgEACgEIABgMIgBgLQgCgGgDgDQgDgDgGAAQgGAAgDADg");
	this.shape_66.setTransform(14.9,7.4);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#000000").s().p("AgOAwQgGgDgFgFQgFgFgCgGQgCgFgBgHIAAgRIAAgQQABgHACgGQACgFAFgFQAFgFAGgDQAHgDAHAAQAIAAAHADQAGADAFAFQAFAFACAFQACAGABAHIAAAQIAAARQgBAHgCAFQgCAGgFAFQgFAFgGADQgHADgIAAQgHAAgHgDgAgHgiQgEABgDADIgEAGIgBAJIgBAPIABAQIABAJIAEAGQADADAEABQADACAEAAIAIgCQAEgBADgDIAEgGIABgJIABgQIgBgPIgBgJIgEgGQgDgDgEgBQgEgCgEAAQgEAAgDACg");
	this.shape_67.setTransform(6.5,4.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-6.4,124.8,92.8);


(lib.btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 5
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgLApIgLgDIgCgVQAHAEAFACQAFACAFAAQAEAAADgCQADgDAAgDQAAgFgKgFIgCgCIgFgDQgIgDgEgGQgEgFAAgHQAAgJAIgHQAHgFAKAAIAJABIALACIAAASIgLgFIgJgCQgDABgCABQgCACAAADIABADIAEAEIAIAEQAMAHAEAFQAEAFAAAHQAAALgIAHQgIAIgMAAIgJgBg");
	this.shape.setTransform(28.3,-0.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAUA0IgEgLIgfAAIgFALIgTAAIAnhPIABAAIAnBPgAgJAbIATAAIgKgXgAgHghIAKgTIAMAAIgPATg");
	this.shape_1.setTransform(22.1,-1.6);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAAAqIgWgnIgHAkIgQAAIAQhQIABAAIAdAyIAbgyIACAAIAQBQIgSAAIgGgkIgVAng");
	this.shape_2.setTransform(14.1,-0.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAVAoIgGgLIgeAAIgFALIgTAAIAnhPIABAAIAnBPgAgKAPIAUAAIgKgXg");
	this.shape_3.setTransform(3.4,-0.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AggAnIAAhNIAUAAQAVAAAMAKQAMALAAARQAAALgEAIQgFAJgKAFQgFAEgGAAQgGACgJAAgAgOAXIAEAAQALgBAHgFQAHgHAAgKQAAgJgHgHQgHgFgLAAIgEAAg");
	this.shape_4.setTransform(-3.5,-0.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAgAqIgwgtIAAAqIgRAAIAAhQIACAAIAvAtIAAgqIASAAIAABQg");
	this.shape_5.setTransform(-11.5,-0.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgXAnIAAhNIAvAAIAAAQIgdAAIAAAOIAYAAIAAAPIgYAAIAAAQIAdAAIAAAQg");
	this.shape_6.setTransform(-18.2,-0.3);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAKAnIgUgfIgCAAIAAAfIgSAAIAAhNIAUAAQAJAAAFABQAFABAEADQAEAEADAEQACAFAAAFQAAAHgEAGQgDAFgHADIAXAhgAgMgCIAEAAQAHAAACgDQAEgDAAgFQAAgGgEgCQgCgDgIAAIgDAAg");
	this.shape_7.setTransform(-24,-0.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgaAnIAAhNIAUAAQAIAAAGABQAFACAEADQAFADACAFQADAFAAAFQAAAMgJAGQgIAGgOAAIgCAAIgBAAIAAAdgAgHgDIADAAQAGAAAEgDQAEgCAAgFQAAgGgEgCQgEgDgHAAIgCAAg");
	this.shape_8.setTransform(-30.4,-0.3);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAUAoIgEgLIgfAAIgFALIgTAAIAnhPIABAAIAnBPgAgKAPIAUAAIgKgXg");
	this.shape_9.setTransform(-37.2,-0.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 图层 2
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgxA8IA7g8Ig7g7IAoAAIA7A7Ig7A8g");
	this.shape_10.setTransform(39,0);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(1));

	// 图层 1
	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#296DC0").s().p("AldCCQg2AAgmgmQgmgmAAg2QAAg1AmgmQAmgmA2AAIK7AAQA1AAAnAmQAmAmAAA1QAAA2gmAmQgnAmg1AAg");

	this.timeline.addTween(cjs.Tween.get(this.shape_11).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-48,-13,96,26);


(lib.blue = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#2DC3E8").s().p("AnzH0IAAvnIPnAAIAAPng");
	this.shape.setTransform(50,50);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,100);


(lib.Title_Movie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.instance = new lib.Title("synched",0);
	this.instance.parent = this;
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-2.8,143.3,33.8);


(lib.PhD_Movie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// PhD
	this.instance = new lib.PhD("synched",0);
	this.instance.parent = this;
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,10,148,152);


(lib.Logo_Movie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.instance = new lib.logo("synched",0);
	this.instance.parent = this;
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,324,72);


(lib.cta_Movie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.instance = new lib.btn("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(48,13);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},9).wait(8).to({startPosition:0},0).to({x:56},4).to({x:48},3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,96,26);


(lib.copyend_movie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.instance = new lib.copy_end("synched",0);
	this.instance.parent = this;
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-6.4,124.8,92.8);


(lib.copy3_movie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.instance = new lib.copy3("synched",0,false);
	this.instance.parent = this;
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},4).wait(35).to({startPosition:0},0).to({alpha:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6,-33,108.4,87.9);


(lib.copy2_movie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.instance = new lib.copy2("synched",0,false);
	this.instance.parent = this;
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},4).wait(35).to({startPosition:0},0).to({alpha:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(10,-4,117.6,28);


(lib.copy1_movie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// 图层 1
	this.instance = new lib.copy1("synched",0,false);
	this.instance.parent = this;
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},4).wait(35).to({startPosition:0},0).to({alpha:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9.1,-29,134.9,108.4);


(lib.ColorCube = function(mode,startPosition,loop) {
if (loop == null) { loop = false; }	this.initialize(mode,startPosition,loop,{});

	// green
	this.instance = new lib.green("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(10,10,0.88,2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.84},9,cjs.Ease.get(1)).wait(45).to({startPosition:0},0).to({scaleX:0.88},10,cjs.Ease.get(1)).wait(115).to({startPosition:0},0).to({regX:0.1,regY:0.7,scaleX:0.9,scaleY:0.08,x:10.1,y:168.1},10,cjs.Ease.get(1)).wait(21));

	// blue
	this.instance_1 = new lib.blue("synched",0);
	this.instance_1.parent = this;
	this.instance_1.setTransform(106,10,0.88,2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.01,x:193},9,cjs.Ease.get(1)).wait(45).to({startPosition:0},0).to({scaleX:1.84,x:106},10,cjs.Ease.get(1)).wait(45).to({scaleX:1.76,x:105.9},0).to({scaleX:0.01,x:106},9,cjs.Ease.get(1)).to({_off:true},1).wait(45).to({_off:false},0).to({scaleX:0.88},10,cjs.Ease.get(1)).wait(5).to({startPosition:0},0).to({regX:0.1,regY:0.7,scaleX:0.9,scaleY:0.08,x:105.1,y:168.1},10,cjs.Ease.get(1)).wait(21));

	// yellow
	this.instance_2 = new lib.yellow("synched",0);
	this.instance_2.parent = this;
	this.instance_2.setTransform(202,10,0.88,2.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(54).to({startPosition:0},0).to({scaleX:0.01,x:289},10,cjs.Ease.get(1)).wait(45).to({startPosition:0},0).to({scaleX:1.84,x:106},10,cjs.Ease.get(1)).wait(45).to({startPosition:0},0).to({regX:0.1,scaleX:0.88,x:202.1},10,cjs.Ease.get(1)).wait(5).to({startPosition:0},0).to({regX:0.5,regY:0.7,scaleX:0.9,scaleY:0.08,x:200.5,y:168.1},10,cjs.Ease.get(1)).wait(21));

	// 图层 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A4NUUMAAAgonMAwbAAAMAAAAong");
	this.shape.setTransform(150,125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(210));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5,-5,310,260);


// stage content:
(lib._300x250 = function(mode,startPosition,loop) {
if (loop == null) { loop = false; }	this.initialize(mode,startPosition,loop,{});

	// cta
	this.instance = new lib.cta_Movie("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(245.4,217.2,0.92,0.92,0,0,0,48.2,13.2);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(214).to({_off:false},0).wait(26));

	// copy_end
	this.instance_1 = new lib.copyend_movie("synched",0,false);
	this.instance_1.parent = this;
	this.instance_1.setTransform(155.4,16,1.1,1.1,0,0,0,0.3,0.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(204).to({_off:false},0).wait(36));

	// Title
	this.instance_2 = new lib.Title_Movie("synched",0,false);
	this.instance_2.parent = this;
	this.instance_2.setTransform(155,137,0.85,0.85);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(189).to({_off:false},0).wait(51));

	// Ph.D
	this.instance_3 = new lib.PhD_Movie("synched",0,false);
	this.instance_3.parent = this;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(189).to({_off:false},0).wait(51));

	// logo
	this.instance_4 = new lib.Logo_Movie("synched",0,false);
	this.instance_4.parent = this;
	this.instance_4.setTransform(10.2,194.4,0.58,0.58,0,0,0,0.3,0.6);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(184).to({_off:false},0).wait(56));

	// copy3
	this.instance_5 = new lib.copy3_movie("synched",0,false);
	this.instance_5.parent = this;
	this.instance_5.setTransform(150,114.1);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(115).to({_off:false},0).to({_off:true},55).wait(70));

	// copy2
	this.instance_6 = new lib.copy2_movie("synched",0,false);
	this.instance_6.parent = this;
	this.instance_6.setTransform(130,114);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(60).to({_off:false},0).to({_off:true},55).wait(125));

	// copy1
	this.instance_7 = new lib.copy1_movie("synched",0,false);
	this.instance_7.parent = this;
	this.instance_7.setTransform(45,102);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(9).to({_off:false},0).to({_off:true},51).wait(180));

	// ColorCube
	this.instance_8 = new lib.ColorCube("synched",0,false);
	this.instance_8.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(240));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(145,120,310,260);
// library properties:
lib.properties = {
	width: 300,
	height: 250,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"images/drphoto.jpg", id:"drphoto"}
	],
	preloads: []
};




})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{}, AdobeAn = AdobeAn||{});
var lib, images, createjs, ss, AdobeAn;