(function (lib, img, cjs, ss, an) {

var p; // shortcut to reference prototypes
lib.ssMetadata = [
		{name:"jaco_feoh17_300x600_atlas_", frames: [[192,135,42,64],[192,71,45,62],[0,212,140,252],[142,303,67,37],[214,201,32,79],[203,342,50,27],[192,0,53,69],[142,342,59,32],[142,212,70,89],[0,0,190,210]]}
];


// symbols:



(lib._150120_160x600_fepa_footleft = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib._150120_160x600_fepa_footright = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib._150120_160x600_fepa_fridge = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib._150120_160x600_fepa_hat = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib._150120_160x600_fepa_leftarm = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib._150120_160x600_fepa_leftfootshadow = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib._150120_160x600_fepa_rightfoot = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib._150120_160x600_fepa_rightfootshadow = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib._150120_160x600_fepa_suitcase = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib._300x600_fridge = function() {
	this.spriteSheet = ss["jaco_feoh17_300x600_atlas_"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();
// helper functions:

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


(lib._stage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#306EB5").s().p("AsfH5IAAvxIY/AAIAAPxg");
	this.shape.setTransform(80,50.5,1.887,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib._stage, new cjs.Rectangle(-70.9,0,302,101), null);


(lib.shadow = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AkhEJIBanzIHpgoIAAIlg");
	this.shape.setTransform(31,32.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.shadow, new cjs.Rectangle(2,5,58,55), null);


(lib.fridgesuitcase = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib._150120_160x600_fepa_suitcase();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.999,0.999);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgesuitcase, new cjs.Rectangle(0,0,70,89), null);


(lib.fridgerightleg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib._150120_160x600_fepa_footright();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.999,0.999);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgerightleg, new cjs.Rectangle(0,0,45,62), null);


(lib.fridgerightfootshadow = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib._150120_160x600_fepa_rightfootshadow();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.999,0.998);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgerightfootshadow, new cjs.Rectangle(0,0,59,32), null);


(lib.fridgerightarm = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib._150120_160x600_fepa_rightfoot();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.999,0.999);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgerightarm, new cjs.Rectangle(0,0,53,69), null);


(lib.fridgeleftleg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib._150120_160x600_fepa_footleft();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.999,0.999);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgeleftleg, new cjs.Rectangle(0,0,42,64), null);


(lib.fridgeleftfootshadow = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib._150120_160x600_fepa_leftfootshadow();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.999,0.998);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgeleftfootshadow, new cjs.Rectangle(0,0,50,27), null);


(lib.fridgeleftarmbase = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgqBLIAAgXIABgKIgBgVQAAgFgGgGQgGgGAAgCQAAgEACgBIAIgBQAGAAgDgUQAAgKABgMQACgMAAgNQAAgFAPgGQASgGAaAAQAMAAAHAJQAGAHAAAGQAGABADAIIgBAaQAAADgCACIgCAGIgBAGIgCAHIACATQAAAFgIAhQAAAOgOALQgSAOgjAAQgNAAgDgOg");
	mask.setTransform(4.2,9.6);

	// 150120_160x600_fepa_leftarm.png
	this.instance = new lib._150120_160x600_fepa_leftarm();
	this.instance.parent = this;
	this.instance.setTransform(0.1,-0.4,0.998,0.999);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgeleftarmbase, new cjs.Rectangle(0.1,0.7,9.6,17.8), null);


(lib.fridgeleftarm = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgVHRIgIgBQgFgCgFAAQgIAAgcgMQgbgLgHgFQgqgfgXhPQgQg0AAgdIgCgaIABhHQAAgzAJg4QAKg7ASg1IASgvQANggAGgTQAKgyAGgNQASguAAgFQAAgPgKgTQgJgUAAgXIABgYQAAgSALgJQACgCADgIIAFgKQAPgUAQgCIBDgMIAVABQAUAAAWAdQAZAgANA1IAOAwQALAgAOBMIAVCBQAJA+AAAoIACAkQAAAoADBeIgDA4QAAAFgLA7IgLA7QgMAygaAOQgOAIgfAGQgeAGgTAAg");
	mask.setTransform(17.4,47.5);

	// 150120_160x600_fepa_leftarm.png
	this.instance = new lib._150120_160x600_fepa_leftarm();
	this.instance.parent = this;
	this.instance.setTransform(0.1,-0.4,0.998,0.999);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgeleftarm, new cjs.Rectangle(0.1,0.7,32,77.8), null);


(lib.fridgehat = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib._150120_160x600_fepa_hat();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.999,0.999);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgehat, new cjs.Rectangle(0,0,67,37), null);


(lib.fridgefridge = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib._150120_160x600_fepa_fridge();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgefridge, new cjs.Rectangle(0,0,140,252), null);


(lib.fridgeend = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// png
	this.instance = new lib._300x600_fridge();
	this.instance.parent = this;
	this.instance.setTransform(63,-34);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.fridgeend, new cjs.Rectangle(63,-34,190,210), null);


(lib.copy3banner = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// copy
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AiPFhQg0gkgWhSQgWhSABiHQgBhPAGhJQAGhIAXg6QAXg5AxghQAwgiBUAAQBbgBA1AlQA0AkAWBSQAWBSgBCHQABBPgGBJQgHBJgWA5QgXA5gxAhQgxAihUAAIgCAAQhZAAg0gkgAA0EJQASgYAHg4QAHg4AAhiIAAhSQAAhHgEgvQgEgugJgaQgJgagRgKQgQgKgZAAQghgBgSAYQgSAYgHA4QgIA4ABBiIAABSQAABHAEAvQADAuAKAaQAJAaARAKQAQAKAYAAQAhABATgYg");
	this.shape.setTransform(258.3,100.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ah+FoQgsgUgYghQgXgggJglQgIgkAAghIAAgUICVAAQgBAaAGAdQAFAcAQAVQAQAUAhABQAuAAAWglQAWgmAAhKQAAg/gIgjQgIgigTgPQgUgOgiAAQghABgSASQgSASgEAgIiLAAIAcmeIGNAAIAAB5IkYAAIgRCuIADAAQAVgeAjgOQAigOAxAAQA2ABAkAVQAlAUAVAjQAVAjAIAqQAJArAAAuQAAA/gLA0QgLA0gbAlQgbAmgwAUQgwAUhIABQhIgBgtgVg");
	this.shape_1.setTransform(203.9,100.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgXEzIAAg9Qg6gFgdgUQgegUgLgfQgKgfABgkIAAgPIBgAAQAAAUACARQADARAJANQAIAMATAFIAAiNIgjgNQgzgSgXghQgWgjAAgvQAAhAAigkQAigkA/gHIAAgwIArAAIAAAwQAzAFAcAUQAdATALAdQALAcgBAgIAAAJIhgAAQAAgbgIgRQgHgRgSgGIAACEIA3AWQAaAKAUAPQATAOAKAYQALAYAAAmQAABLgkAkQgjAjhGAEIAAA9gAAUCsQAWgFAJgQQAKgPAAgUQAAgagLgQQgKgQgUgKgAgwimQgJAOgBAWQAAAlAjAVIAAhvQgQAEgJANg");
	this.shape_2.setTransform(158.8,87.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AggFxIAAqpIi+AAIAAg4IG9AAIAAA4Ii+AAIAAKpg");
	this.shape_3.setTransform(259.8,15.9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("Ai6FxIAArhIFsAAIAAA4IkqAAIAAEMIEXAAIAAA3IkXAAIAAEuIEzAAIAAA4g");
	this.shape_4.setTransform(213.8,15.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("Ah1FVQg0gogchUQgchVAAiEQAAiDAchUQAchVA0goQA0gpBLABQBGAAAtAcQAuAcAXAyQAYAxADBAIhBAAQAAgtgQglQgRglgggWQgggWgxAAQg0gBgmAgQglAggVBIQgUBHAAB2QAAB3AUBIQAVBHAlAgQAmAgA0AAQBLgBAnhBQAohCAAiCIAAgPIiuAAIAAg3IDrAAIAAF3IgzAAIAAh6IgCAAQgLApgZAeQgYAeghARQggAQglAAIgCAAQhJAAg0gog");
	this.shape_5.setTransform(163.3,15.9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgvBfIAAi9IARAAIAACuIBOAAIAAAPg");
	this.shape_6.setTransform(130.3,-11.4);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgvBfIAAi9IARAAIAACuIBOAAIAAAPg");
	this.shape_7.setTransform(118.6,-11.4);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgJAVQAFgDACgGQACgGAAgKIgHAAIAAgbIARAAIAAAbQAAALgEAKQgEAKgLAFg");
	this.shape_8.setTransform(109.9,-17.7);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAABgQgZABgOgOQgOgNAAgeIAAiIIARAAIAACIQAAAqAkAAQAmAAgBgqIAAiIIARAAIAACIQAAAegOANQgNAOgZAAIgCgBg");
	this.shape_9.setTransform(101.2,-11.3);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgsBLQgQgYAAgzQAAgyAQgYQAQgXAcAAQAdAAAQAXQAQAYAAAyQAAAzgQAYQgQAXgdAAQgcAAgQgXgAAgBBQAMgUAAgtQgBgtgLgTQgMgTgUAAQgUAAgLATQgMATAAAtQAAAuAMATQALATAUAAQAVAAALgTg");
	this.shape_10.setTransform(87,-11.5);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgIBfIAAhMIgzhxIASAAIApBeIAqheIASAAIgzBxIAABMg");
	this.shape_11.setTransform(74.3,-11.4);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("Ag5BfIAAi9IAuAAQAoAAAOAYQAPAYgBAuQABAugPAYQgOAZgoAAgAgoBQIAcAAQAbACANgTQAMgRAAguQAAgsgMgTQgNgRgbAAIgcAAg");
	this.shape_12.setTransform(55.5,-11.4);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAiBfIhIilIgBAAIAAClIgQAAIAAi9IAWAAIBICkIAAAAIAAikIARAAIAAC9g");
	this.shape_13.setTransform(40.8,-11.4);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AAxBfIgQg3IhBAAIgQA3IgSAAIA4i9IAVAAIA4C9gAAeAZIgehqIAAAAIgcBqIA6AAg");
	this.shape_14.setTransform(26.5,-11.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// back
	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#76B443").s().p("A6POiIAA9DMA0fAAAIAAdDg");
	this.shape_15.setTransform(168,58);

	this.timeline.addTween(cjs.Tween.get(this.shape_15).wait(1));

}).prototype = getMCSymbolPrototype(lib.copy3banner, new cjs.Rectangle(0,-35,336,186), null);


(lib.copy3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1E4598").s().p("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");
	this.shape.setTransform(130,208);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#727273").s().p("AJEUCIgGgBIAAgMIAFABQAHAAADgGIACgHIgWhOIARAAIANA6IAAAAIAMg6IAQAAIgVBPQgEAQgFAEQgFAEgKAAIgCAAgAHcUBIAAhmIAOAAIAAAKQAFgLANgBQANAAAFALQAGALAAATQAAAYgIAIQgHAIgIAAQgNgBgFgKIAAAigAHtStQgDAHAAANQAAANADAIQACAHAIAAQAHABADgGQADgHAAgPQAAgNgCgIQgDgHgIgBQgIABgCAHgAGYUBIAAhmIAOAAIAAAKQAFgLANgBQANAAAFALQAGALAAATQAAAYgIAIQgHAIgIAAQgNgBgFgKIAAAigAGpStQgDAHAAANQAAANADAIQACAHAIAAQAHABADgGQADgHAAgPQAAgNgCgIQgDgHgIgBQgIABgCAHgAj+TjQgJgHAAgZQgBgQAGgNQAFgMASgBQAQAAAFAJQAGAJAAAQIAAAIIgoAAIAAAFQAAAIACAHQACAIAJAAQAIgBACgGQACgGAAgEIAOAAQAAANgHAHQgHAIgMAAIgCAAQgJAAgIgHgAj1SqQgDAGAAAHIAAACIAZAAIAAgEQAAgIgDgEQgDgFgGAAQgHAAgDAGgAmOTjQgJgHAAgZQgBgQAGgNQAFgMASgBQAQAAAFAJQAGAJAAAQIAAAIIgoAAIAAAFQAAAIACAHQACAIAJAAQAIgBACgGQACgGAAgEIAOAAQAAANgHAHQgHAIgMAAIgCAAQgJAAgIgHgAmFSqQgDAGAAAHIAAACIAZAAIAAgEQAAgIgDgEQgDgFgGAAQgHAAgDAGgAFTTUQAAgMAFgFQAFgFAIgCIAMgDQAEgBACgCQADgCAAgFQABgLgMAAQgHAAgCAEQgDAFABAFIgPAAQAAgMAGgGQAGgHAPAAQAKAAAHAFQAHAEAAAKIAAAsQABAFADAAIADAAIAAAKQgDABgFAAQgFABgEgDQgDgCgBgGQgGAMgNAAQgTAAgBgWgAFyTDIgJADQgHAEABAJQAAAFACADQACADAFAAQAOAAAAgSIAAgNQgDADgFABgAD6TjQgGgGAAgLIAAgDIAOAAIAAACQgBAOANAAQAMAAAAgLQAAgJgIgCIgNgFQgIgDgEgFQgEgFAAgJQAAgKAHgGQAHgFAMAAQAOABAFAGQAFAHAAAHIAAAEIgOAAIAAgCQAAgFgDgEQgCgDgGAAQgEAAgDACQgDACAAAGQgBAEADACQACADAGACIAKADQARAFAAARQgBANgHAFQgIAGgMAAQgOAAgFgHgAB1TeQgGgLAAgSQgBgSAHgLQAGgKAQgBQARABAGAKQAGALAAASQAAATgHAKQgGALgQABQgQgBgGgLgACAStQgCAHAAANQAAAPACAHQADAHAIAAQAIAAADgHQADgHgBgPQABgMgDgIQgDgIgIAAQgIAAgDAIgAgQTeQgHgLABgSQgBgSAHgLQAGgKAPgBQARABAFAJQAFAKgBAIIgPAAQAAgGgCgFQgCgFgHAAQgHAAgDAIQgCAHAAANQAAANACAIQADAIAHAAQAMAAAAgSIAOAAQAAAOgGAIQgGAIgOAAQgPgBgGgLgAjBTjQgGgGAAgLIAAgDIAOAAIAAACQgBAOANAAQAMAAAAgLQAAgJgIgCIgNgFQgIgDgEgFQgEgFAAgJQAAgKAHgGQAHgFAMAAQAOABAFAGQAFAHAAAHIAAAEIgOAAIAAgCQAAgFgDgEQgCgDgGAAQgEAAgDACQgDACAAAGQgBAEADACQACADAGACIAKADQARAFAAARQgBANgHAFQgIAGgMAAQgOAAgFgHgAo8TeQgHgLAAgSQAAgSAGgLQAGgKARgBQAQABAGAKQAGALAAASQAAATgGAKQgHALgPABQgQgBgGgLgAoxStQgDAHABANQgBAPADAHQADAHAIAAQAIAAACgHQADgHAAgPQAAgMgDgIQgCgIgIAAQgIAAgDAIgAqGTfQgHgJABgLIAAgDIAQAAIAAADQAAASARAAQAHAAAEgEQAEgEAAgGQAAgIgEgEQgEgEgHgCIgLgEQgLgEgFgHQgFgGAAgLQAAgOAJgHQAIgIAPAAQASABAGAJQAFAIgBAJIAAACIgQAAIAAgCQABgOgPgBQgFAAgEAEQgEADgBAIQAAAGAEAEQAEAEAIADIAKAEQAWAHgBAUQAAAQgJAHQgJAIgPAAQgTgBgGgKgAAyTlQgEgEAAgLIAAgwIgKAAIAAgLIAKAAIAAgWIAQAAIAAAWIAMAAIAAALIgMAAIAAAuQgBAIAIAAIAFAAIAAALQgFABgHAAIgCABQgHAAgDgEgAh/TlQgEgEAAgLIAAgwIgLAAIAAgLIALAAIAAgWIAPAAIAAAWIANAAIAAALIgNAAIAAAuQAAAIAHAAIAGAAIAAALQgFABgIAAIgCABQgGAAgDgEgAIhToIAAhmIAPAAIAABmgADZToIAAg1QABgOgLAAQgFAAgEAEQgDAEAAAHIAAA0IgQAAIAAhNIAPAAIAAAJIAAAAQAGgKAOgBQAJAAAFAFQAFAEAAAMIAAA6gABTToIAAhNIAPAAIAABNgAgyToIAAhNIAQAAIAABNgAhfToIAAhNIAPAAIAAAMQAFgNANgBIAEABIAAAPIgHAAQgFgBgFAEQgFADAAALIAAAugAkyToIAAhNIAQAAIAAAMQAFgNANgBIADABIAAAPIgGAAQgGgBgEAEQgFADAAALIAAAugAm0ToIAAg1QAAgOgKAAQgEAAgEAEQgEAEAAAHIAAA0IgPAAIAAg1QAAgOgJAAQgFAAgEAEQgDAEAAAHIAAA0IgQAAIAAhNIAPAAIAAAJIAAAAQAHgKALgBQAIAAAFAEQAEADABAFQAGgLANgBQAJAAAFAFQAFAFAAALIAAA6gAJ+TnIAAgSIAQAAIAAASgABTSRIAAgQIAPAAIAAAQgAgySRIAAgQIAQAAIAAAQgAEDvKQgWgHgOgWQgNgWgBgoIAAjLIhMB4IBdCwIhGAAIg/h+IgXAjIAABbIg+AAIAAkzIA+AAIAAB7IABAAIBOh7IB6AAIAADWQAAAXAHAPQAIAPAVAAQAVAAAIgPQAIgPgBgXIAAjWIA+AAIAADWQAAAngOAVQgOAWgWAJQgWAIgaAAIgDAAQgYAAgVgIgAi3vXQgXgUgHgkQgHgkABgvQgBgvAHgkQAHgjAXgVQAWgUAuAAQAsABAUARQAVASAFAZQAGAZgBAXIg+AAQABghgJgPQgIgQgVAAQgXAAgIAbQgIAbABBBQAAAuAEAXQAEAYAJAIQAJAJANgBQALABAJgGQAJgGAFgRQAFgRAAghIA+AAQAAAigIAcQgHAcgVARQgWAQgoABQguAAgWgVgAGrvIIAAkzIBsAAQAfAAATANQASAOAIAUQAIAVAAAYQAAAvgbAXQgaAWgsAAIghAAIAAB7gAHpxwIAbAAQATAAALgMQALgLAAgXQABgXgLgMQgKgNgXAAIgZAAgAkwvIIAAkzIA+AAIAAEzgAn4vIIAAkzIBtAAQAfAAASANQATAOAIAUQAIAVAAAYQgBAvgaAXQgaAWgtAAIghAAIAAB7gAm6xwIAcAAQASAAALgMQAMgLAAgXQAAgXgKgMQgKgNgXAAIgaAAg");
	this.shape_1.setTransform(217.4,180.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgSATQgHgIAAgLQAAgJAHgIQAIgIAKAAQALAAAHAIQAIAIAAAJQAAALgIAIQgHAHgLAAQgLAAgHgHgAgQgPQgGAHAAAIQAAAKAGAGQAHAHAJAAQAJAAAGgHQAHgGAAgKQAAgIgHgHQgGgHgJAAQgJAAgHAHgAAHAPIAAgFQAAgEgDgCQgCgBgDABIgEAAIAAALIgFAAIAAgdIAKAAQAEAAADACQAFABAAAGIgDAFIgFABQAEAAABADQABAAAAABQAAAAABABQAAAAAAABQAAABAAAAIAAACIAAACIAAACIABABgAgFAAIAFAAIAEAAQADgBAAgEQAAAAAAgBQAAgBgBAAQAAgBAAAAQgBAAgBAAQgBgCgDAAIgFAAg");
	this.shape_2.setTransform(226.9,421.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AhUBwIAFglIARAAQAKAAAGgDQAFgEAEgHIgnisIAuAAIAVB5IABAAIAwh5IAtAAIhUC2QgJAXgOAJQgOAJgXAAg");
	this.shape_3.setTransform(222.2,410.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AhGBpQgPgJgEgLQgFgMABgMIAtAAQABAKAIAGQAIAGAQAAQAUAAALgKQALgIACgQIADgSQgMAKgOAEQgOAFgMAAQgWAAgQgKQgQgLgHgSQgIgRADgZQAEgZANgTQANgSASgJQATgLAVAAQATAAALAGQAKAFAHAKIAAAAIADgRIAqAAIgXCjQgDAZgOAMQgNANgWAFQgUAFgbAAQgcgBgOgIgAgShDQgLAGgFAKQgGAKAAAKQgCAKACAKQADAJAIAHQAIAHAQABQAPgBAKgHQAKgHAGgJQAFgKABgKQABgKgCgKQgDgKgIgGQgIgIgQAAQgPAAgJAIg");
	this.shape_4.setTransform(205.7,410.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ag8BWIAYinIAqAAIgEAXIABAAQAJgOAQgHQAOgGATAAIgFApQgQAAgMAFQgNAFgKALQgIAKgDARIgLBSg");
	this.shape_5.setTransform(193.4,407.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("Ag3BMQgTgLgIgUQgIgUAEgZQAEgYANgUQAOgUAVgLQAWgMAbAAQAsAAARAaQARAagHAtIiBAAQgBAMAFAJQAGAKAJAFQAKAFALAAQAPgBALgEQAMgFAHgGIAIgIIAhATQgIALgMAJQgNAJgSAHQgRAFgXABQgdAAgSgMgAgUgpQgNAJgFAOIBUAAQABgFgDgHQgDgIgIgGQgIgHgOAAQgSAAgNAKg");
	this.shape_6.setTransform(178.9,407.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AAZBWIAOhmQACgLgFgJQgGgJgQgBQgPAAgMALQgMALgEAWIgMBYIgrAAIAYinIArAAIgDAQIABAAQALgKANgFQANgFANAAQAfAAANAPQAMAOgDAcIgRByg");
	this.shape_7.setTransform(161.5,407.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AhnB3IAhjtICuAAIgFAqIiBAAIgHA2IB2AAIgGAmIh1AAIgIA9ICIAAIgGAqg");
	this.shape_8.setTransform(144.1,404.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AhoB3IAhjtICwAAIgGAqIiAAAIgIA2IB1AAIgFAmIh1AAIgPBng");
	this.shape_9.setTransform(86.1,404.1);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgqBjQgKgLAEgTIAZiyIApAAIgGAyIAmAAIgFAdIgmAAIgKBUQgDAKAEAFQACAGAMgBIATgBIgFAhQgPADgSABQgaAAgJgLg");
	this.shape_10.setTransform(129.9,405);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("Ag5BPQgUgIgKgOIAkgXQAGAKAMAFQANAFAQAAQAPAAALgFQAJgHACgHQABgIgLgEQgLgEgOgCQgQgDgPgEQgQgFgJgJQgKgKACgSQADgTAMgNQAMgLATgGQASgGAVAAQAVAAAOAGQAOAFAIAHQAIAHAEAGIgiAaQgDgJgJgHQgKgHgTgBQgOAAgJAEQgJAFgBAIQgBAIAKAEIAaAGQAQACAQAEQAQAFAJAIQALALgDASQgDAUgNAOQgNANgSAGQgTAGgUAAQgegBgVgIg");
	this.shape_11.setTransform(116.7,407.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#000000").s().p("Ag8BWIAYinIApAAIgEAXIACAAQAJgOAPgHQAPgGATAAIgGApQgPAAgNAFQgNAFgJALQgJAKgCARIgLBSg");
	this.shape_12.setTransform(105,407.3);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("AggBUIAYinIApAAIgYCng");
	this.shape_13.setTransform(96.5,407.6);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#366AA9").s().p("AJhAYQhAgRhSgLQhQgMhcgIQhcgHhigEQhhgEhggCQhhgBhbAAQhbABhOACQhQABg8ADIhkAEIgiACQBKgHBXgHQBdgFBngFQBogFBqgDQBqgCBpAAQBqABBiAFQBjAEBYAKQBYAKBGAQQBHAPAxAVIgIAtQgrgWhAgSg");
	this.shape_14.setTransform(140.6,423.8);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#000000").s().p("AAHAVIAGgYIAAgIQgCgDgFAAQgDAAgDADQgFACgCAIIgEAWIgIAAIAJgoIAHAAIgCAFIAFgEQADgCAFAAQAFgBAFAEQADADgBAIIgGAbg");
	this.shape_15.setTransform(245.9,441.3);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000000").s().p("AgRAPQgDgHACgHQABgJAHgGQAGgHAIAAQAKAAAEAHQADAGgCAJQgCAHgGAHQgGAGgJAAQgJAAgEgGgAgHgJQgDAGgBAEQgBAEABAFQABAFAIABQAGgBAEgFQADgFABgEQABgEgCgGQAAgFgIgBQgGABgEAFg");
	this.shape_16.setTransform(241.7,441.3);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("AgQARQgCgGABgDIAHAAQgBACACADQABADAHAAQADAAADgCQADgBABgEQAAgBAAAAQAAAAAAgBQAAAAgBgBQAAAAAAgBIgGgCIgHgCQgJgBACgHQABgIAGgCQAFgDAFgBQAHABADADQADACAAACIAAAGIgHAAQABgCgBgEQgCgCgGAAIgEABQgDACgBADQAAABAAAAQAAABAAAAQAAABAAAAQAAABABAAIAEACIAGACQAMABgCAJQgCAGgFAEQgGACgFAAQgMAAgCgEg");
	this.shape_17.setTransform(237.5,441.3);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#000000").s().p("AgJAdIAJgpIAGAAIgIApgAABgUIABgIIAIAAIgCAIg");
	this.shape_18.setTransform(234.9,440.6);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("AgUAWQgCgIACgIQACgIAFgFQAGgGAHAAQAFAAADACQADADAAABIAAAAIAEgVIAHAAIgLA4IgHAAIABgGIgBAAIgFAGIgGABQgLgBgCgGgAgKgCQgDAFgBAFQgBAGABAFQADAEAFAAQAEAAADgDQAEgDADgIIAAgKQgBgGgHAAQgHAAgDAFg");
	this.shape_19.setTransform(232,440.6);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#000000").s().p("AgaAdIAMg5IApAAIgCAHIggAAIgEASIAeAAIgCAGIgdAAIgFATIAiAAIgCAHg");
	this.shape_20.setTransform(227.2,440.6);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#000000").s().p("AgQAPQgEgHACgHQACgJAGgGQAFgHAKAAQAJAAAEAHQADAGgCAJQgCAHgGAHQgGAGgJAAQgJAAgDgGgAgHgJQgDAGgBAEIAAAJQABAFAIABQAGgBAEgFQADgFABgEQABgEgBgGQgBgFgIgBQgGABgEAFg");
	this.shape_21.setTransform(219.9,441.3);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#000000").s().p("AgUAWQgCgIABgIQADgIAFgFQAGgGAHAAQAFAAADACQADADAAABIAAAAIAFgVIAGAAIgLA4IgHAAIABgGIAAAAIgGAGIgGABQgLgBgCgGgAgKgCQgDAFgBAFQgBAGACAFQACAEAFAAQAEAAADgDQAEgDADgIIAAgKQgBgGgHAAQgHAAgDAFg");
	this.shape_22.setTransform(215.8,440.6);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#000000").s().p("AgQAQQgDgFABgKQACgIAGgHQAHgHAJAAQAJAAADAHQACAGgCAKIgdAAQgDAOANAAQADAAAEgDIAEgFIAHAAQgBACgCADQgDAEgEACIgEACIgHAAQgJABgDgGgAgEgKQgEADgCAFIAWAAQABgFgCgDQgBgFgGAAQgEAAgEAFg");
	this.shape_23.setTransform(211.1,441.3);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#000000").s().p("AgJAdIALg5IAIAAIgMA5g");
	this.shape_24.setTransform(208.3,440.6);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#000000").s().p("AgQAPQgEgHACgHQACgJAGgGQAFgHAKAAQAJAAAEAHQADAGgCAJQgCAHgGAHQgGAGgJAAQgJAAgDgGgAgHgJQgDAGgBAEIAAAJQABAFAIABQAGgBAEgFQADgFABgEIAAgKQgBgFgIgBQgGABgEAFg");
	this.shape_25.setTransform(205,441.3);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#000000").s().p("AgOAdIAKgyIgTAAIACgHIAtAAIgCAHIgTAAIgJAyg");
	this.shape_26.setTransform(202.1,440.6);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#000000").s().p("AgKAIQgCgDABgFQABgEAEgDQAEgEAEgBQAFABADAEQADADAAAEQgCAFgEADQgEAFgFAAQgFAAgDgFg");
	this.shape_27.setTransform(196,440.6);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#000000").s().p("AgWAcIACgGIAEAAQAAABABAAQAAAAABgBQAAAAABAAQAAgBAAAAIAGgIIgGgpIAHAAIAFAgIARggIAHAAIgXAnQgFAMgEADQgEADgGAAIgDgBg");
	this.shape_28.setTransform(190.3,442.2);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#000000").s().p("AAGAVIAGgYQABgGgBgCQgBgDgFAAQgDAAgEADQgEACgCAIIgFAWIgHAAIAJgoIAHAAIgCAFIAFgEQADgCAFAAQAFgBAEAEQAEADgBAIIgGAbg");
	this.shape_29.setTransform(186.1,441.3);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#000000").s().p("AAIAUQAAgBAAAAQgBgBAAAAQAAgBAAgBQAAAAAAgBIgGAFQgDACgGAAQgGAAgDgDQgCgEABgFQAAgDADgEQAEgEAIgBIAKgBIADgBQABgBAAAAQAAAAAAgBQABAAAAgBQAAAAAAgBQACgGgKAAQgEAAgDACIgDAFIgGAAQAEgOAPABIAFAAIAGADQACADgBAFIgFAXQAAAAAAABQAAAAAAABQABAAAAAAQABAAAAAAIACAAIAAAFIgFABQgEgBgBgBgAAHABIgHACIgGABQgEABgBAEQgCAHAIABQAFAAAEgDQAEgDABgEIABgHQAAAAAAAAQAAAAgBAAQAAAAgBAAQAAABgBAAg");
	this.shape_30.setTransform(181.7,441.3);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#000000").s().p("AgVAdIAMg4IAHAAIgCAFIAEgEQADgCAGAAQAIAAAEAGQADAFgCAJQgCAIgFAHQgGAGgJABQgEAAgDgCIgDgDIgEAUgAgDgQIgEALQgCAHAEADQADAEACgBQAGAAAEgEQADgEABgGQACgFgBgGQgBgFgIAAQgGAAgDAGg");
	this.shape_31.setTransform(177.2,442.1);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#000000").s().p("AASAVIAFgaQABgEgBgCQgBgDgEAAQgFAAgDADQgDAEgBAEIgFAYIgHAAIAGgbQAAgDAAgCQAAgDgEAAQgDAAgEADQgFACgCAIIgEAWIgIAAIAJgoIAHAAIgCAFIAFgEQAEgCAFAAQAFAAABACQADACAAACIAGgFQADgBAFAAQAEgBAEADQADADgBAJIgGAbg");
	this.shape_32.setTransform(171.9,441.3);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#000000").s().p("AgRAPQgDgHACgHQABgJAHgGQAGgHAIAAQAKAAAEAHQADAGgCAJQgCAHgGAHQgGAGgJAAQgJAAgEgGgAgHgJQgDAGgBAEQgCAEACAFQABAFAIABQAGgBAEgFQADgFABgEQABgEgCgGQAAgFgIgBQgGABgEAFg");
	this.shape_33.setTransform(166.6,441.3);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#000000").s().p("AgWAXQgFgHADgQQACgNAJgIQAIgIAMAAQALAAAFAFQAEAGgBAIIgHAAQgBgIgEgCQgEgCgFAAQgHAAgGAGQgGAFgCALQgDAKADAGQACAGALABQADAAAFgDQAGgDAEgJIAIAAQgFAKgFAEQgGAFgFABIgHACQgLAAgGgHg");
	this.shape_34.setTransform(161.8,440.6);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#000000").s().p("AgRAcQgFgDABgIIAGAAQABAFADABIAEABQAIAAADgFQADgGAAgDIABgCQgEAFgIAAQgKAAgCgHQgDgGACgIQACgJAGgGQAFgGAIAAQAFAAACACIADAFIACgFIAGAAIgIAkIgCAIQgCAFgFAEQgEADgJAAIgDABIgGgCgAgHgRIgDAKQgBAHACADQABAFAGAAQADAAAEgDQAEgDACgHQABgFgBgGQAAgGgIgBQgGABgEAFg");
	this.shape_35.setTransform(154.3,442.1);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#000000").s().p("AAHAVIAGgYQABgGgBgCQgCgDgFAAQgDAAgDADQgFACgCAIIgEAWIgIAAIAKgoIAGAAIgBAFIAEgEQADgCAGAAQAFgBAEAEQADADgBAIIgGAbg");
	this.shape_36.setTransform(149.8,441.3);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#000000").s().p("AgJAdIAJgpIAFAAIgHApgAABgUIABgIIAIAAIgDAIg");
	this.shape_37.setTransform(147.2,440.6);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#000000").s().p("AgJAYQgBgCABgEIAFgaIgFAAIABgGIAGAAIACgMIAGAAIgDAMIAHAAIgBAGIgGAAIgFAZQAAABAAAAQAAABAAAAQAAABABAAQAAAAAAAAIACABIACAAIgBAFIgFABQgFgBgBgCg");
	this.shape_38.setTransform(145.3,440.8);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#000000").s().p("AAHAUIAAgFIgGAFQgDACgGAAQgGAAgDgDQgCgEAAgFIAEgHQADgEAJgBIAKgBIADgBIACgEQABgGgJAAQgFAAgCACIgDAFIgHAAQAFgOAOABIAFAAIAHADQACADgBAFIgFAXQAAAAAAABQAAAAAAABQAAAAABAAQAAAAAAAAIADAAIgBAFIgFABQgEgBgBgBgAAHABIgIACIgGABQgDABgBAEQgCAHAHABQAGAAADgDQAEgDABgEIACgHIgDABg");
	this.shape_39.setTransform(141.6,441.3);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#000000").s().p("AAHAVIAGgYIAAgIQgCgDgFAAQgDAAgDADQgFACgCAIIgEAWIgIAAIAJgoIAHAAIgBAFIAEgEQADgCAGAAQAEgBAFAEQADADgBAIIgGAbg");
	this.shape_40.setTransform(137.2,441.3);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#000000").s().p("AgIAdIAIgpIAHAAIgIApgAACgUIABgIIAHAAIgCAIg");
	this.shape_41.setTransform(134.4,440.6);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#000000").s().p("AASAVIAFgaQABgEgBgCQgBgDgEAAQgFAAgEADQgCAEgBAEIgFAYIgHAAIAGgbIAAgFQAAgDgEAAQgEAAgEADQgEACgCAIIgFAWIgHAAIAJgoIAHAAIgCAFIAFgEQAEgCAFAAQAFAAABACQADACAAACQACgDAEgCQADgBAFAAQAEgBAEADQADADgBAJIgGAbg");
	this.shape_42.setTransform(130,441.3);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#000000").s().p("AgQATQgEgDABgIIAGgcIAHAAIgFAaQgBAFABADIAFABQAGAAAEgEIAEgJIAEgWIAIAAIgJAoIgHAAIACgGIgBAAIgFAFQgDACgFAAIgCAAQgDAAgDgCg");
	this.shape_43.setTransform(124.8,441.4);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#000000").s().p("AgJAdIALg5IAHAAIgLA5g");
	this.shape_44.setTransform(121.9,440.6);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#000000").s().p("AgIAdIALg5IAGAAIgLA5g");
	this.shape_45.setTransform(120.1,440.6);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#000000").s().p("AgJAdIALg5IAIAAIgLA5g");
	this.shape_46.setTransform(118.1,440.6);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#000000").s().p("AgPAQQgEgFABgKQADgIAFgHQAHgHAJAAQAJAAADAHQADAGgCAKIgdAAQgDAOAMAAQAEAAADgDQADgDABgCIAHAAQAAACgDADQgCAEgEACIgFACIgGAAQgJABgDgGgAgEgKQgEADgCAFIAXAAQABgFgCgDQgCgFgGAAQgEAAgEAFg");
	this.shape_47.setTransform(112.4,441.3);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#000000").s().p("AAHAdIAGgbQABgEgBgCQgCgDgEAAQgFAAgDADQgEAEgCAFIgEAYIgIAAIANg5IAGAAIgEAWIAEgFQAEgCAFAAQAFAAAEADQADADgBAHIgGAdg");
	this.shape_48.setTransform(107.9,440.6);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#000000").s().p("AgOAdIALgyIgTAAIABgHIAtAAIgCAHIgTAAIgJAyg");
	this.shape_49.setTransform(104.2,440.6);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#000000").s().p("AgKAIQgDgDACgFQAAgEAFgDQAEgEAEgBQAFABADAEQADADAAAEQgCAFgEADQgFAFgEAAQgFAAgDgFg");
	this.shape_50.setTransform(98.1,440.6);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#000000").s().p("AAHAVIAFgYQABgGgBgCQgBgDgFAAQgDAAgEADQgEACgCAIIgFAWIgHAAIAJgoIAHAAIgCAFIAFgEQADgCAFAAQAFgBAEAEQAEADgBAIIgGAbg");
	this.shape_51.setTransform(92.1,441.3);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#000000").s().p("AgRAPQgDgHABgHQACgJAHgGQAFgHAJAAQAKAAAEAHQADAGgCAJQgCAHgGAHQgGAGgJAAQgJAAgEgGgAgHgJQgDAGgBAEQgCAEACAFQABAFAIABQAGgBAEgFQADgFABgEQABgEgCgGQgBgFgHgBQgGABgEAFg");
	this.shape_52.setTransform(87.9,441.3);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#000000").s().p("AgQARQgCgGABgDIAHAAQgBACABADQACADAGAAQAEAAADgCQADgBAAgEQABgBAAAAQAAAAAAgBQAAAAgBgBQAAAAAAgBIgGgCIgHgCQgJgBABgHQACgIAGgCQAFgDAFgBQAHABADADQADACAAACQABAEgBACIgHAAQABgCgBgEQgCgCgGAAIgEABQgEACAAADQAAABAAAAQAAABAAAAQAAABAAAAQAAABAAAAIAFACIAGACQAMABgCAJQgCAGgFAEQgGACgFAAQgMAAgCgEg");
	this.shape_53.setTransform(83.6,441.3);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#000000").s().p("AgJAdIAJgpIAHAAIgJApgAABgUIABgIIAIAAIgCAIg");
	this.shape_54.setTransform(81,440.6);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#000000").s().p("AgUAWQgCgIABgIQACgIAGgFQAFgGAIAAQAFAAADACIACAEIAAAAIAGgVIAGAAIgMA4IgGAAIABgGIgGAGIgHABQgKgBgCgGgAgKgCIgEAKQgCAGADAFQABAEAGAAQAEAAADgDQAEgDACgIQABgFAAgFQgBgGgHAAQgHAAgDAFg");
	this.shape_55.setTransform(78.1,440.6);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#000000").s().p("AgaAdIAMg5IApAAIgDAHIggAAIgDASIAdAAIgBAGIgeAAIgEATIAhAAIgBAHg");
	this.shape_56.setTransform(73.3,440.6);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#000000").s().p("AgQAPQgEgHABgHQADgJAFgGQAGgHAJAAQAKAAAEAHQADAGgCAJQgCAHgGAHQgGAGgJAAQgKAAgCgGgAgHgJQgEAGAAAEQgBAEABAFQABAFAHABQAHgBADgFQAEgFABgEQABgEgBgGQgCgFgHgBQgGABgEAFg");
	this.shape_57.setTransform(66,441.3);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#000000").s().p("AgIAdIAIgpIAGAAIgHApgAABgUIACgIIAHAAIgCAIg");
	this.shape_58.setTransform(63.1,440.6);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#000000").s().p("AAHAdIAGgbQABgEgBgCQgBgDgFAAQgFAAgDADQgEAEgCAFIgEAYIgIAAIANg5IAGAAIgEAWIABAAIADgFQAEgCAFAAQAFAAAEADQADADgBAHIgGAdg");
	this.shape_59.setTransform(59.7,440.6);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#000000").s().p("AgVAYQgFgEgBgHQgBgHABgGQACgFAEgHQAEgHAGgFQAIgFAJAAQALAAAFAFQAFAFABAHQABAHgCAFQAAAGgFAHQgEAHgHAEQgHAGgJAAQgLAAgFgGgAgKgPQgGAFgDAKQgCAKAEAGQAEAHAJAAQAJAAAGgHQAGgGADgKQACgKgEgFQgEgHgJAAQgIAAgHAHg");
	this.shape_60.setTransform(54.8,440.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.copy3, new cjs.Rectangle(22.3,52.4,260.5,392.8), null);


(lib.copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1F429B").s().p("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");
	this.shape.setTransform(139.5,451.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#76B443").s().p("AKSBPQgPgLgBgiIAAh4IAiAAIAAB4QAAANAFAIQAEAJAMAAQAMAAAEgJQAEgIAAgNIAAh4IAjAAIAAB4QgBAggQAMQgQAMgWAAIgEAAQgUAAgPgLgAwKBPQgPgLgCgiIAAh4IAjAAIAAB4QAAANAFAIQAEAJAMAAQAMAAAEgJQAEgIAAgNIAAh4IAjAAIAAB4QgBAggQAMQgQAMgWAAIgEAAQgUAAgPgLgAO4BOQgOgLgEgVQgDgUAAgaQAAgaADgUQAEgUAOgMQAMgLAaAAQAaAAANALQAMAMAEAUQAEAUAAAaQAAAagEAUQgEAVgMALQgNALgaABQgagBgMgLgAPxAxQAFgPAAgiQAAgigFgPQgEgPgPAAQgPAAgFAPQgFAPABAiQgBAiAFAPQAFAPAPAAQAPAAAEgPgAGpBOQgNgLgEgVQgEgUAAgaQAAgaAEgUQAEgUANgMQANgLAaAAQAZAAANALQAMAMAFAUQAEAUgBAaQAAAagDAUQgFAVgMALQgMALgaABQgagBgNgLgAHjAxQAFgPgBgiQABgigFgPQgEgPgPAAQgPAAgFAPQgFAPAAAiQAAAiAFAPQAFAPAPAAQAPAAAEgPgAEmBMQgNgNABgYIAAgHIAiAAIAAAFQAAANAFAHQAFAHAOAAQAIAAAGgFQAGgFAAgLQAAgMgGgGQgIgGgQgGQgYgIgLgKQgLgMAAgVQAAgaAOgMQAOgNAaAAQAXAAAPALQAPALAAAYIAAAFIgiAAQABgZgTgBQgMABgEAGQgFAGABAIQAAAHADAGQAEAGALAEIAbAMQATAIAHAKQAHALgBAQQAAAbgPANQgQANgcAAQgegBgNgNgAg6BMQgNgNAAgYIAAgHIAjAAIAAAFQAAANAFAHQAFAHAOAAQAHAAAGgFQAGgFAAgLQABgMgIgGQgFgGgRgGQgYgIgLgKQgLgMAAgVQAAgaAOgMQAOgNAaAAQAWAAAPALQAOALABAYIAAAFIghAAQAAgZgSgBQgMABgEAGQgEAGAAAIQAAAHAEAGQADAGALAEIAZAMQAUAIAHAKQAHALgBAQQAAAbgPANQgQANgcAAQgdgBgNgNgARzBWIgrh4IgBAAIAAB4IggAAIAAisIApAAIAqB2IABAAIAAh2IAfAAIAACsgANwBWIAAisIAjAAIAACsgAMdBWIAAiPIgmAAIAAgdIBuAAIAAAdIgmAAIAACPgAIZBWIAAisIAjAAIAACQIA+AAIAAAcgADCBWIgIgkIguAAIgIAkIgkAAIAuisIArAAIAuCsgACSAVIAiAAIgRhNIgBAAgAh2BWIAAisIAjAAIAACsgAkbBWIAAisIBgAAIAAAdIg9AAIAAApIA6AAIAAAbIg6AAIAAAvIBAAAIAAAcgAlMBWQgFgHABgLIgBghQgBgVgUgBIgTAAIAABJIgjAAIAAisIBBAAQAWAAALALQANAMAAAWQAAAjgdAHIAAAAQARACAGAMQAFAMAAAbQAAANACAIQABAHAFADIAAABgAl5gKIAPAAQANAAAGgGQAHgGAAgOQAAgYgYAAIgRAAgAoLBWIAAisIBhAAIAAAdIg9AAIAAApIA5AAIAAAbIg5AAIAAAvIA/AAIAAAcgApABWIAAhNIgoAAIAABNIgjAAIAAisIAjAAIAABCIAoAAIAAhCIAjAAIAACsgArcBWIAAiPIgmAAIAAgdIBuAAIAAAdIgmAAIAACPgAt/BWIAAiPIgnAAIAAgdIBvAAIAAAdIgmAAIAACPgAyaBWIAAisIA7AAQAWAAANAKQAOAKAAAYQAAAOgGAKQgHAKgNAEIAAAAQAPADAIAJQAJAKAAASQAAAVgMAOQgMAPgeAAgAx3A9IAOAAQAMAAAIgGQAIgGAAgPQAAgOgIgGQgHgGgLABIgQAAgAx3gPIAKAAQAcABAAgYQABgMgHgFQgGgFgNAAIgNAAg");
	this.shape_1.setTransform(138.9,411.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.copy2, new cjs.Rectangle(5.7,402.7,267.7,70), null);


(lib.copy1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1F429B").s().p("AJ4DEIAAkxIA7AAIAAAdIABAAQAMgSARgJQARgIAWAAQAjABAXAQQAXARALAbQALAcAAAgQAAAegMAbQgLAbgWAPQgWARghABQgUAAgSgJQgSgIgMgSIgBAAIAABsgALKg5QgMAKgFARQgFARAAARQAAATAFAQQAGAQAMALQAMAJAUABQAUgBAMgJQALgLAFgQQAFgQAAgTQAAgRgFgRQgFgQgMgLQgMgKgUgBQgUAAgMALgAF4DEIAAkxIA7AAIAAAdIABAAQALgSASgJQARgIAVAAQAkABAWAQQAXARALAbQALAcAAAgQAAAegLAbQgLAbgWAPQgWARghABQgVAAgSgJQgSgIgLgSIgBAAIAABsgAHKg5QgMAKgFARQgFARAAARQAAATAFAQQAFAQAMALQAMAJAUABQAUgBAMgJQAMgLAFgQQAFgQAAgTQAAgRgFgRQgGgQgMgLQgMgKgTgBQgVAAgLALgADLB7QghAAgWgRQgVgRgBgiQAAgaALgOQALgOASgFQARgGAUgDIAkgFQAQgCALgFQAKgGAAgMQAAgTgMgGQgLgGgRAAQgSAAgLAJQgKAHgCATIg+AAQACgdAQgRQAPgQAYgIQAXgGAaAAQAXAAAXAFQAXAEAPAPQAPAOABAbIAAB0QgBAQACAOQACANAEAHIg/AAQgDgKgBgLQgPAPgUAGQgTAHgTAAIgDAAgAD+APIgdAEQgPADgLAGQgLAHAAARQAAARALAHQALAFAQAAQAYAAALgLQAKgJADgMQADgMgBgIIAAgXQgIAGgOADgAPhB7Qg2gBgeghQgfggAAg1QAAgiAOgaQAPgbAagQQAagPAigBQAnAAAZAUQAZASAMAfQALAegCAiIijAAQABAeAOAOQAPAOAaAAQATgBANgIQANgKAEgLIA2AAQgNApgbASQgbASglAAIgCAAgAPBg7QgLAHgFAMQgFALAAAJIBlAAQgEgXgLgNQgMgMgWAAQgUAAgLAJgAu1BaQggggAAg2QAAg3AgggQAfgfA2gBQA2ABAfAfQAfAgABA3QgBA2gfAgQgfAgg2ABQg2gBgfgggAuBg5QgMAKgFARQgFAQAAASQAAASAFAQQAFAQAMALQAMALAVAAQAVAAAMgLQAMgLAFgQQAFgQAAgSQAAgSgFgQQgFgRgMgKQgMgLgVAAQgVAAgMALgAlIBtQgVgLgBghIAAiEIglAAIAAgqIAlAAIAAhEIA/AAIAABEIAtAAIAAAqIgtAAIAABuQgBAQAGAFQAFAGAQAAQAJAAAKgCIAAAwIgRACIgTABIgDAAQgcAAgTgKgAT/B0IAAh/QAAgbgJgOQgJgOgWAAQgZAAgMAPQgLAPAAAjIAAB1Ig+AAIAAjhIA7AAIAAAgIABAAQAMgUATgJQASgJAUAAQAhAAASAMQASALAHAVQAHAVAAAdIAACJgAAlB0IAAh+QAAgcgJgOQgJgOgVAAQgZAAgMAQQgLAPAAAiIAAB1Ig+AAIAAk3IA+AAIAAB2IABAAQANgTARgKQASgJARAAQAhAAASAMQASAMAHAUQAHAVAAAdIAACJgAo4B0IAAh/QABgbgKgOQgJgOgVAAQgaAAgLAPQgMAPAAAjIAAB1Ig+AAIAAjhIA7AAIAAAgIACAAQAMgUASgJQATgJAUAAQAhAAASAMQASALAHAVQAHAVAAAdIAACJgAxkB0IgpiXIgBAAIgmCXIhAAAIhIjhIBBAAIAqCYIABAAIAmiYIA8AAIAmCYIABAAIAqiYIBAAAIhHDhgAnPhTQARgGAGgLQAGgMAAgQIgdAAIAAhDIA+AAIAABDQABAegSATQgRAVgcADg");
	this.shape.setTransform(140.8,381.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#76B443").s().p("AAXBNQgMgLgFgUQgEgUABgaQgBgaAEgTQAFgUAMgLQANgMAZAAQAaAAANAMQAMALAEAUQAEAUAAAZQAAAagEAUQgEAUgMALQgNAMgaAAQgaAAgMgMgABRAxQAEgPAAgiQAAghgEgPQgFgPgPAAQgPAAgEAPQgFAPABAhQgBAiAFAPQAEAPAPgBQAPABAFgPgAmTBMQgNgNAAgYIAAgHIAjAAIAAAFQAAAMAFAIQAEAGAOAAQAIAAAGgEQAGgGABgLQAAgLgIgGQgGgGgSgGQgWgHgLgLQgLgLAAgWQAAgZAOgMQAOgNAZAAQAYAAAOALQAPAKAAAZIAAAFIghAAQAAgZgTgBQgMABgDAFQgFAGAAAJQAAAHAEAGQADAFALAEIAbAMQATAIAHAKQAHALAAAPQgBAbgQAOQgPAMgcAAQgdAAgNgNgAJ5BWIAAhEIgthmIAnAAIAXBBIAAAAIAYhBIAmAAIgtBmIAABEgAIFBWIAAiqIAiAAIAACOIA9AAIAAAcgAGFBWIAAiqIA6AAQAVgBAOAKQANAJABAZQAAAOgHAKQgGAKgNAEIAAAAQAOACAIAJQAJALAAAQQAAAWgMANQgMAPgeABgAGoA8IANAAQAMAAAIgFQAHgGABgPQAAgOgIgGQgHgGgMAAIgOAAgAGogOIAKAAQAbAAAAgXQAAgMgGgFQgHgFgMAAIgMAAgAFbBWIgIgkIguAAIgIAkIgkAAIAuiqIAqAAIAuCqgAEsAVIAhAAIgQhMIgBAAgACGBWIAAiqIA6AAQAWgBANAKQANAJAAAZQAAAOgGAKQgGAKgOAEIAAAAQAPACAJAJQAHALABAQQAAAWgMANQgMAPgdABgACoA8IAOAAQANAAAHgFQAHgGABgPQAAgOgIgGQgHgGgLAAIgQAAgACogOIAKAAQAcAAAAgXQAAgMgGgFQgGgFgNAAIgNAAgAgpBWQgFgIAAgKIgBghQABgVgVAAIgSAAIAABIIgjAAIAAiqIBAAAQAVgBAMALQAMALAAAXQABAigdAHIAAABQARABAGAMQAEAMAAAaQABAOABAIQACAHAEADIAAABgAhVgKIAOAAQANAAAGgFQAHgHAAgOQAAgXgYAAIgQAAgAjuBWIAAiqIA8AAQAaABALAPQAKAPAAAUQgBAbgOALQgOAMgZAAIgTAAIAABFgAjMgHIAPAAQALAAAGgGQAGgHAAgMQAAgOgFgGQgGgHgNAAIgOAAgAnPBWIAAiqIAjAAIAACqgAoFBWIAAhNIgpAAIAABNIgiAAIAAiqIAiAAIAABBIApAAIAAhBIAjAAIAACqgAqhBWIAAiOIgmAAIAAgcIBuAAIAAAcIgmAAIAACOg");
	this.shape_1.setTransform(145.4,341.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.copy1, new cjs.Rectangle(6.7,333,268.3,68.4), null);


(lib.buttoncopy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{copy2:1});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// copy
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AA3DiQgOgNgFgXQgEgWAAgeQAAgeAEgWQAFgXAOgNQAOgNAdAAQAdAAAOANQAOANAFAXQAEAWAAAeQAAAegEAWQgFAXgOANQgOANgdAAQgdAAgOgNgABMBTQgFARAAAmQAAAnAFARQAFAQARAAQARAAAFgQQAFgRAAgnQAAgngFgQQgFgRgRAAIgBAAQgQAAgFARgAE6DrIAAjCIBsAAIAAAgIhFAAIAAAuIBBAAIAAAgIhBAAIAAA0IBIAAIAAAggADUDrIgtjCIAqAAIAbCQIABAAIAdiQIAoAAIgsDCgAgUDrIAAibIAAAAIgjCbIgeAAIgiibIgBAAIAACbIgkAAIAAjCIA6AAIAcCJIAAAAIAciJIA5AAIAADCgAkYDrIAAjCIBsAAIAAAgIhFAAIAAAuIBBAAIAAAgIhBAAIAAA0IBIAAIAAAggAlPDrQgFgIAAgMIgBglQAAgYgXgBIgVAAIAABSIgnAAIAAjCIBIAAQAYAAAOANQAOAMAAAZQAAAUgIAMQgIANgQADIAAABQATACAGANQAGAOAAAeQAAAPABAIQACAJAFADIAAABgAmBB+IAQAAQAPAAAHgHQAIgHAAgPQgBgbgaAAIgTAAgAi6gkQgQAAgOgFQgOgFgIgOQgJgNAAgaIAAiHIAnAAIAACHQgBAPAFAJQAFAJANABQAOgBAFgJQAFgJgBgPIAAiHIAnAAIAACHQgBAkgSAOQgRANgYAAIgCAAgAE0g4QgMgTAAgmQAAgmANgUQANgTAgAAQAhgBAMAUQANATgBAnQAAAlgNAUQgNATgfABIgCAAQggAAgMgUgAFRiWQgEAOABAXQgBAWAEAPQADAOAOAAQALAAAEgMQAFgMAAgbQAAgbgFgNQgEgMgLAAQgOABgDAOgAhjgzQgPgPABgbIAAgIIAnAAIAAAGQgBAOAGAIQAFAIAPAAQAKAAAHgGQAGgGABgMQAAgNgIgHQgIgHgTgGQgagIgMgOQgNgNAAgYQABgcAQgOQAPgPAcAAQAbAAAQAMQAQANAAAbIAAAGIgkAAQAAgcgVgBQgNAAgFAHQgFAHAAAJQAAAIAEAHQAEAGAMAFIAfANQAVAJAHANQAIAMgBARQAAAfgQAOQgSAPggAAQghAAgOgPgADygvQgHgIABgWIAAhUIgTAAIAAgZIATAAIAAgqIAlAAIAAAqIAWAAIAAAZIgWAAIAABPQAAAJADADQACAEAIAAIAJAAIAAAaQgMABgNAAIgCAAQgTAAgHgIgABvgoIAAhWIgtAAIAABWIgnAAIAAjCIAnAAIAABKIAtAAIAAhKIAnAAIAADCgAl7goIAAjCIBEAAQAeABAMARQAMARAAAXQgBAegQAOQgRAOgcAAIgVAAIAABOgAlUiSIASAAQALAAAHgIQAHgHABgPQAAgOgHgIQgGgHgPAAIgQAAg");
	this.shape.setTransform(49.5,16.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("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");
	this.shape_1.setTransform(50,13);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(7,-7,85,47.8);


(lib.buttoncircleside = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4D8C1C").s().p("Al2DiQibibAAjaIABgbIgBAAIAAjPIQjAAIAADPIgBAAIABAbQAADaicCbQiaCcjcAAQjaAAicicg");
	this.shape.setTransform(53,67.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.buttoncircleside, new cjs.Rectangle(0,29.7,106,76.3), null);


(lib.buttoncircle = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#76B443").s().p("Al2F2QibiaAAjcQAAjaCbicQCcibDaAAQDcAACaCbQCcCcAADaQAADcicCaQiaCcjcAAQjaAAicicg");
	this.shape.setTransform(53,53);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.buttoncircle, new cjs.Rectangle(0,0,106,106), null);


(lib.button = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AkNEOIAAobIIbAAIAAIbg");
	this.shape.setTransform(27,27);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.button, new cjs.Rectangle(0,0,54,54), null);


(lib.arrow = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#76B443").s().p("A72AFICYh4IFTkPQDCicCeiCQCdiCAigkIAAKQQABAFCRAAQCRAAEUg8QETg9GLizQGLizH1liQh5EoglDIQgkDIADAIIJNElQgFAHjZBjQjYBjlsBrQlsBsnBAdQm/AdnViHIAAKpg");
	this.shape.setTransform(178.3,101.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.arrow, new cjs.Rectangle(0,0,356.6,202.2), null);


(lib.fridgeinner = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"in":1});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_30 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(30).call(this.frame_30).wait(1));

	// fridge suitcase
	this.instance = new lib.fridgesuitcase();
	this.instance.parent = this;
	this.instance.setTransform(101,6.1,1.098,1.098,-64.7,0,0,32.2,11.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({rotation:-34.9,x:49.5,y:71.9},3).to({scaleX:1.1,scaleY:1.1,rotation:0,y:71.8},2).wait(22));

	// fridge left arm
	this.instance_1 = new lib.fridgeleftarmbase();
	this.instance_1.parent = this;
	this.instance_1.setTransform(35.9,4.8,1.1,1.1,0,0,0,6.5,9.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({_off:false},0).wait(30));

	// fridge left arm
	this.instance_2 = new lib.fridgeleftarm();
	this.instance_2.parent = this;
	this.instance_2.setTransform(36.1,5.8,0.66,0.66,-83,0,0,6.4,9.2);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({_off:false},0).to({regX:6.5,regY:9.1,scaleX:1.1,scaleY:1.1,rotation:-77.2,x:36,y:5.7},3).to({scaleX:1.1,scaleY:1.1,rotation:0,x:35.9,y:4.8},3,cjs.Ease.get(-1)).wait(24));

	// fridge fridge
	this.instance_3 = new lib.fridgefridge();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-18,23,0.937,0.937,0,0,0,69.8,126);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(31));

	// fridge hat
	this.instance_4 = new lib.fridgehat();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-28.8,-109.7,1.1,1.1,0,0,0,33.5,18.4);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12).to({_off:false},0).wait(19));

	// fridge hat
	this.instance_5 = new lib.fridgehat();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-53.5,-63.3,1.099,1.099,-21.1,0,0,33.5,18.5);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(2).to({_off:false},0).to({rotation:15,x:-32.2,y:-184.9},5,cjs.Ease.get(1)).to({regY:18.4,scaleX:1.1,scaleY:1.1,rotation:38.3,x:-28.8,y:-129.7},4,cjs.Ease.get(-1)).to({_off:true},1).wait(19));

	// fridge right arm
	this.instance_6 = new lib.fridgerightarm();
	this.instance_6.parent = this;
	this.instance_6.setTransform(-23.8,2.1,0.644,0.644,-47.4,0,0,50.5,61.5);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).to({regY:61.6,scaleX:1.1,scaleY:1.1,rotation:-18.1,x:-77.9,y:-0.9},3).to({regY:61.5,scaleX:1.1,scaleY:1.1,rotation:0,x:-81.7,y:-0.5},3).wait(9).to({scaleX:1.1,scaleY:1.1,rotation:-34.9,x:-78.7,y:1.5},4,cjs.Ease.get(-1)).to({scaleX:1.1,scaleY:1.1,rotation:0,x:-81.7,y:-0.5},3).to({scaleX:1.1,scaleY:1.1,rotation:-34.9,x:-78.7,y:1.5},3).to({scaleX:1.1,scaleY:1.1,rotation:0,x:-81.7,y:-0.5},4,cjs.Ease.get(1)).wait(1));

	// fridge right leg
	this.instance_7 = new lib.fridgerightleg();
	this.instance_7.parent = this;
	this.instance_7.setTransform(-12,86.7,0.554,0.554,31.1,0,0,34.5,1.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({_off:false},0).to({regX:34.6,scaleX:1.1,scaleY:1.1,rotation:21.3,x:-35.8,y:130},3).to({scaleX:1.1,scaleY:1.1,rotation:0,x:-38.7,y:136},3).wait(24));

	// fridge left leg
	this.instance_8 = new lib.fridgeleftleg();
	this.instance_8.parent = this;
	this.instance_8.setTransform(-13.6,84.9,0.555,0.555,-11.8,0,0,9.7,3.2);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1).to({_off:false},0).to({scaleX:1.1,scaleY:1.1,rotation:-23,x:12.1,y:128.5},3).to({scaleX:1.1,scaleY:1.1,rotation:0,x:14.2,y:131.5},3).wait(24));

	// fridge right foot shadow
	this.instance_9 = new lib.fridgerightfootshadow();
	this.instance_9.parent = this;
	this.instance_9.setTransform(-57.3,207.7,1.1,1.1,0,0,0,29.4,16);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(7).to({_off:false},0).wait(24));

	// fridge left foot shadow
	this.instance_10 = new lib.fridgeleftfootshadow();
	this.instance_10.parent = this;
	this.instance_10.setTransform(28,189.7,1.1,1.1,0,0,0,24.9,13.4);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(7).to({_off:false},0).wait(24));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-83.4,-95,131.1,236.1);


(lib.buttonmain = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{over:1,out:5});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_4 = function() {
		this.stop();
	}
	this.frame_8 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4).call(this.frame_4).wait(4).call(this.frame_8).wait(1));

	// copy
	this.copy_mc = new lib.buttoncopy();
	this.copy_mc.parent = this;
	this.copy_mc.setTransform(145.4,9.4,1,1,0,0,0,47.4,20.4);

	this.timeline.addTween(cjs.Tween.get(this.copy_mc).to({y:16.4},4).to({y:9.4},4).wait(1));

	// button circle
	this.instance = new lib.buttoncircle();
	this.instance.parent = this;
	this.instance.setTransform(146.7,6.4,1.164,0.966,0,0,0,53,53);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:13.4},4).to({y:6.4},4).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgKD8Qi1iVAAjTIABgaIgBAAIAAjHITQAAIAADHIAAAAIAAAaQAADTi1CVQi0CWj/AAQkAAAiziWg");
	mask.setTransform(104.1,40.2);

	// button circle side
	this.instance_1 = new lib.buttoncircleside();
	this.instance_1.parent = this;
	this.instance_1.setTransform(146.6,29.4,1.163,0.965,0,0,0,53,53);

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({y:36.4},4).to({y:29.4},4).wait(1));

	// button circle
	this.instance_2 = new lib.buttoncircle();
	this.instance_2.parent = this;
	this.instance_2.setTransform(146.9,32.4,1.334,1.107,0,0,0,53,53);
	this.instance_2.filters = [new cjs.ColorFilter(0, 0, 0, 1, 82, 81, 81, 0)];
	this.instance_2.cache(-2,-2,110,110);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(9));

	// button circle
	this.instance_3 = new lib.buttoncircle();
	this.instance_3.parent = this;
	this.instance_3.setTransform(146.9,39.5,1.334,1.107,0,0,0,53,53);
	this.instance_3.filters = [new cjs.ColorFilter(0, 0, 0, 1, 0, 0, 0, 0)];
	this.instance_3.cache(-2,-2,110,110);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(9));

	// button circle
	this.instance_4 = new lib.buttoncircle();
	this.instance_4.parent = this;
	this.instance_4.setTransform(109.9,55.2,1.334,1.107,0,0,0,53,53);
	this.instance_4.alpha = 0.25;
	this.instance_4.filters = [new cjs.ColorFilter(0, 0, 0, 1, 0, 0, 0, 0)];
	this.instance_4.cache(-2,-2,110,110);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(9));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(39.2,-44.8,178.4,158.7);


(lib.arrowmain = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// copy
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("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");
	this.shape.setTransform(81.5,102);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(12));

	// box
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#76B443").s().p("ApmFyIAArjITNAAIAALjg");
	this.shape_1.setTransform(81.5,101);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(12));

	// arrow
	this.instance = new lib.arrow();
	this.instance.parent = this;
	this.instance.setTransform(68.3,108.1,0.136,0.136,-114.4,0,0,178.5,101.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).to({regX:178.3,regY:101.1,scaleX:0.38,scaleY:0.38,rotation:-90,x:82.3,y:179.1},6,cjs.Ease.get(1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(20,64,123,74);


(lib.fridgemain = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"in":1});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_10 = function() {
		this.inner_mc.gotoAndPlay("in");
	}
	this.frame_18 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10).call(this.frame_10).wait(8).call(this.frame_18).wait(1));

	// inner
	this.inner_mc = new lib.fridgeinner();
	this.inner_mc.parent = this;
	this.inner_mc.setTransform(-86.9,291,1,1,0,0,0,-28.9,131.4);

	this.timeline.addTween(cjs.Tween.get(this.inner_mc).to({scaleX:1.08,scaleY:0.89,x:-87.5,y:292},4,cjs.Ease.get(-1)).to({scaleX:1.15,scaleY:0.78,x:-88.1,y:293.1},4,cjs.Ease.get(1)).to({scaleX:1.08,scaleY:1.23,y:293},2,cjs.Ease.get(-1)).to({regX:-29.1,regY:131.2,scaleX:0.92,scaleY:0.92,rotation:1.3,x:-82.2,y:95.6},3,cjs.Ease.get(1)).to({regX:-29.2,scaleX:0.97,scaleY:0.97,rotation:3.3,x:-88,y:206.4},5,cjs.Ease.get(-1)).wait(1));

	// shadow
	this.instance = new lib.shadow();
	this.instance.parent = this;
	this.instance.setTransform(-78.3,283.9,1.694,0.736,0,61,4,27.4,31.1);
	this.instance.alpha = 0.609;
	this.instance.filters = [new cjs.BlurFilter(10, 10, 2)];
	this.instance.cache(0,3,62,59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(8).to({regY:31,scaleX:2.31,scaleY:1,x:-79.9,y:339.9,alpha:0.352},5).to({scaleX:2.7,scaleY:1.17,x:-91.1,y:276.1,alpha:0.609},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-150.8,64.5,159,249.1);


// stage content:
(lib.jaco_feoh17_300x600_011 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{refresh:1,launch:157});

	// timeline functions:
	this.frame_1 = function() {
		stage.enableMouseOver();
		
		this.button_main_mc.addEventListener("mouseover", ctaOver.bind(this));
		this.button_main_mc.addEventListener("mouseout", ctaOut.bind(this));
		this.button_main_mc.addEventListener("click", ctaClick.bind(this));
		
		
		function ctaOver() {
			if (this.playStatus == "init") {
				this.playStatus = "anim";
				this.gotoAndPlay("launch");
			} else if (this.playStatus == "end") {
				this.button_mc.gotoAndPlay("over");
			}
		}
		
		function ctaOut() {
			if (this.playStatus == "end") {
				this.button_mc.gotoAndPlay("out");
			}
		}
		
		function ctaClick() {
			window.open(clickTag, '_blank');
		}
		
		this.button_main_mc.cursor = "pointer"
		
		this.playStatus = "";
	}
	this.frame_32 = function() {
		this.playStatus = "init";
	}
	this.frame_157 = function() {
		this.playStatus = "anim";
		this.button_mc.gotoAndPlay("over");
		this.fridge_mc.gotoAndPlay("in");
	}
	this.frame_171 = function() {
		this.button_mc.copy_mc.gotoAndStop("copy2");
		this.button_mc.gotoAndPlay("out");
	}
	this.frame_280 = function() {
		this.playStatus = "end";
	}
	this.frame_301 = function() {
		//this.replay_mc.addEventListener("mouseover", replayOver.bind(this));
		//this.replay_mc.addEventListener("click", replayClick.bind(this));
		
		//function replayOver() {
		//	this.replay_mc.play();
		//}
		
		//function replayClick() {
		//	this.gotoAndPlay("refresh");
		//	this.playStatus = "";
		//}
	}
	this.frame_314 = function() {
		this.stop();
		this.replay_mc.play();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(31).call(this.frame_32).wait(125).call(this.frame_157).wait(14).call(this.frame_171).wait(109).call(this.frame_280).wait(21).call(this.frame_301).wait(13).call(this.frame_314).wait(1));

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#1F429B").s().p("EgXbAu4MAAAhdvMAu3AAAMAAABdvgEgW9AuaMAt7AAAMAAAhczMgt7AAAg");
	this.shape.setTransform(150,300);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1).to({_off:false},0).wait(314));

	// arrow
	this.instance = new lib.arrowmain();
	this.instance.parent = this;
	this.instance.setTransform(273.9,66.7,1.256,1.257,0,0,0,178.3,101.2);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(157).to({y:-222.3},4,cjs.Ease.get(-1)).to({_off:true},1).wait(152));

	// button
	this.button_mc = new lib.buttonmain();
	this.button_mc.parent = this;
	this.button_mc.setTransform(153.3,763.8,1.221,1.221,0,0,0,150,35);
	this.button_mc._off = true;

	this.timeline.addTween(cjs.Tween.get(this.button_mc).wait(1).to({_off:false},0).wait(25).to({y:561.2},6,cjs.Ease.get(1)).wait(129).to({y:766.2},6,cjs.Ease.get(-1)).wait(113).to({x:152,y:560},5,cjs.Ease.get(1)).wait(30));

	// stage
	this.instance_1 = new lib._stage();
	this.instance_1.parent = this;
	this.instance_1.setTransform(232.6,767.5,1.221,1.221,0,0,0,150,35);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(26).to({_off:false},0).to({y:564.8},6,cjs.Ease.get(1)).wait(129).to({y:769.9},6,cjs.Ease.get(-1)).wait(113).to({y:568.5},5,cjs.Ease.get(1)).wait(30));

	// fridge
	this.fridge_mc = new lib.fridgemain();
	this.fridge_mc.parent = this;
	this.fridge_mc.setTransform(241.8,105.7,1.216,1.216);
	this.fridge_mc._off = true;

	this.timeline.addTween(cjs.Tween.get(this.fridge_mc).wait(1).to({_off:false},0).wait(273).to({regX:-0.1,regY:-0.1,x:241.7,y:-681.6},9,cjs.Ease.get(-1)).to({_off:true},1).wait(31));

	// copy 1
	this.instance_2 = new lib.copy1();
	this.instance_2.parent = this;
	this.instance_2.setTransform(152.8,320.4,1,1,0,0,0,143.8,37.4);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(174).to({_off:false},0).to({y:200.4},5,cjs.Ease.get(1)).wait(43).to({alpha:0.5},5,cjs.Ease.get(-1)).to({alpha:0},5,cjs.Ease.get(1)).to({_off:true},1).wait(82));

	// copy 2
	this.instance_3 = new lib.copy2();
	this.instance_3.parent = this;
	this.instance_3.setTransform(152.8,288.4,1,1,0,0,0,143.8,37.4);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(230).to({_off:false},0).to({y:128.4},7,cjs.Ease.get(1)).wait(37).to({y:-451.6},9,cjs.Ease.get(-1)).to({_off:true},1).wait(31));

	// copy 3
	this.instance_4 = new lib.copy3();
	this.instance_4.parent = this;
	this.instance_4.setTransform(66.5,9,1,1,0,0,0,66.5,9);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(292).to({_off:false},0).to({alpha:0.5},11,cjs.Ease.get(-1)).to({alpha:1},11,cjs.Ease.get(1)).wait(1));

	// end fridge
	this.instance_5 = new lib.fridgeend();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-106.5,273.5,1,1,0,0,0,95.5,91.5);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(282).to({_off:false},0).to({x:31.5},6,cjs.Ease.get(1)).wait(27));

	// copy 3 banner
	this.instance_6 = new lib.copy3banner();
	this.instance_6.parent = this;
	this.instance_6.setTransform(-114,170,1,1,0,0,0,115.5,30.5);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(286).to({_off:false},0).to({x:115.5},9,cjs.Ease.get(1)).wait(20));

	// background button
	this.button_main_mc = new lib.button();
	this.button_main_mc.parent = this;
	this.button_main_mc.setTransform(150,300,5.555,11.111,0,0,0,27,27);

	this.timeline.addTween(cjs.Tween.get(this.button_main_mc).wait(315));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(150,300,300,600);
// library properties:
lib.properties = {
	width: 300,
	height: 600,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/jaco_feoh17_300x600_atlas_.png?1490586645111", id:"jaco_feoh17_300x600_atlas_"}
	],
	preloads: []
};




})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{}, AdobeAn = AdobeAn||{});
var lib, images, createjs, ss, AdobeAn;