(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


// symbols:



(lib.border = function() {
	this.initialize(img.border);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,250);


(lib.downwload = function() {
	this.initialize(img.downwload);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,90,8);


(lib.legal = function() {
	this.initialize(img.legal);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,145,12);


(lib.phone = function() {
	this.initialize(img.phone);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,157,265);


(lib.t1 = function() {
	this.initialize(img.t1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,226,45);


(lib.t2 = function() {
	this.initialize(img.t2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,182,16);


(lib.wendy_outline_sketch = function() {
	this.initialize(img.wendy_outline_sketch);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,53,48);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.wendysLogo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.wendy_outline_sketch();
	this.instance.parent = this;
	this.instance.setTransform(-26.5,-24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.wendysLogo, new cjs.Rectangle(-26.5,-24,53,48), null);


(lib.subtitle1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.legal();
	this.instance.parent = this;
	this.instance.setTransform(-72.5,-6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.subtitle1, new cjs.Rectangle(-72.5,-6,145,12), null);


(lib.phone_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.phone();
	this.instance.parent = this;
	this.instance.setTransform(-80,-134);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.phone_1, new cjs.Rectangle(-80,-134,157,265), null);


(lib.getheapp = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.t1();
	this.instance.parent = this;
	this.instance.setTransform(-113,-24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.getheapp, new cjs.Rectangle(-113,-24,226,45), null);


(lib.downloadnow = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.downwload();
	this.instance.parent = this;
	this.instance.setTransform(-44,-3);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DB163A").s().p("AnBCCQgdAAgUgVQgVgTAAgeIAAh3QAAgdAVgUQAUgVAdAAIODAAQAdAAAVAVQAUAUAAAdIAAB3QAAAdgUAUQgVAVgdAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.downloadnow, new cjs.Rectangle(-52,-13,104,26), null);


(lib.click_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	this.shape.setTransform(150,125);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300,250);


(lib.ainttech = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.t2();
	this.instance.parent = this;
	this.instance.setTransform(-91,-8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.ainttech, new cjs.Rectangle(-91,-8,182,16), null);


// stage content:
(lib._300x250 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		var frequency=10;
		stage.enableMouseOver(frequency);
		_this = this;
		
		_this.click_btn.addEventListener('click', linkM);
		function linkM() {
				// actions
		}
		
		
		_this.click_btn.addEventListener('mouseover', linkN);
		function linkN() {
				 _this.cta.gotoAndPlay("on");
		}
			
		_this.click_btn.addEventListener('mouseout', linkO);
		function linkO() {
			_this.cta.gotoAndPlay("off");
		
		}
	}
	this.frame_83 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(83).call(this.frame_83).wait(1));

	// click_btn
	this.click_btn = new lib.click_btn();
	this.click_btn.name = "click_btn";
	this.click_btn.parent = this;
	this.click_btn.setTransform(150,125,1,1,0,0,0,150,125);
	new cjs.ButtonHelper(this.click_btn, 0, 1, 2, false, new lib.click_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.click_btn).wait(84));

	// Layer_9
	this.instance = new lib.border();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(84));

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("A3bzhMAu3AAAMAAAAnDMgu3AAAg");
	this.shape.setTransform(150,125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(84));

	// subtitle1
	this.instance_1 = new lib.subtitle1();
	this.instance_1.parent = this;
	this.instance_1.setTransform(78.5,241);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(64).to({_off:false},0).to({alpha:1},12).wait(8));

	// downloadnow
	this.instance_2 = new lib.downloadnow();
	this.instance_2.parent = this;
	this.instance_2.setTransform(67,160,0.05,0.05,0,0,0,1,1);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(56).to({_off:false},0).to({regX:0,regY:0,scaleX:1.1,scaleY:1.1,x:66.95,y:159.95},7,cjs.Ease.get(1)).to({scaleX:1,scaleY:1,x:67,y:160},4).wait(17));

	// phone
	this.instance_3 = new lib.phone_1();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-152.5,269);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(40).to({_off:false},0).to({x:229},24,cjs.Ease.quintOut).wait(20));

	// ainttech
	this.instance_4 = new lib.ainttech();
	this.instance_4.parent = this;
	this.instance_4.setTransform(417,122);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(26).to({_off:false},0).to({x:103},6,cjs.Ease.get(1)).to({x:106},7,cjs.Ease.get(1)).wait(45));

	// getheapp
	this.instance_5 = new lib.getheapp();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-140,93);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10).to({_off:false},0).to({x:131,y:89},6,cjs.Ease.get(1)).to({x:128},7,cjs.Ease.get(1)).wait(61));

	// wendysLogo
	this.instance_6 = new lib.wendysLogo();
	this.instance_6.parent = this;
	this.instance_6.setTransform(42,35,0.05,0.05,0,0,0,1,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regX:0,regY:0,scaleX:1.1,scaleY:1.1,x:41.95,y:34.95},5,cjs.Ease.get(1)).to({scaleX:1,scaleY:1,x:42,y:35},3).wait(76));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-103,124,611,276);
// library properties:
lib.properties = {
	id: 'FE59A2EB19588B4D92276D944A3E0AE5',
	width: 300,
	height: 250,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/border.png?1549337661870", id:"border"},
		{src:"images/downwload.png?1549337661870", id:"downwload"},
		{src:"images/legal.png?1549337661870", id:"legal"},
		{src:"images/phone.png?1549337661870", id:"phone"},
		{src:"images/t1.png?1549337661870", id:"t1"},
		{src:"images/t2.png?1549337661870", id:"t2"},
		{src:"images/wendy_outline_sketch.png?1549337661870", id:"wendy_outline_sketch"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['FE59A2EB19588B4D92276D944A3E0AE5'] = {
	getStage: function() { return exportRoot.getStage(); },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}



})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;