(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


// symbols:



(lib.bg = function() {
	this.initialize(img.bg);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,250);


(lib.cowboy = function() {
	this.initialize(img.cowboy);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,90,77);


(lib.drink_base = function() {
	this.initialize(img.drink_base);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,92,171);


(lib.logo = function() {
	this.initialize(img.logo);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,65,47);// helper functions:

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


(lib.tryit = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E12232").s().p("AnfEvQgNgMAAgUQAAgrA1geQAwgdBGgGIAZhAQgmAvgoAAQgDABgEgBQgRgBgMgNQgLgOABgRIABgGQgtAzgvAAQgaAAgPgPQgOgPAAgYQAAgjAdg+QAUguAVgfQgNACgRAAIgWgCQgRAqgiBFQgoBSgXAjIg0guQApgFAwhYQAuhSAAgxQAAgbgMgJQAPABAggHQAhgFAIgFQgQArgNAaIAeABQA/AAAagJQgfAzgZA3QgfBCAAAbQAAASAQAAQAZAAAeghQASgUAPgZIgIAUQgMAXgDAcQAZgcAYgsIgTgNIgHAOIAfhRQAEgKABgNQABgPgNgIIAygGQAlgGAGgEIhIC4QgFAMAAALIAAADQABAGAEACQAEAEAFgBQAhAAArhRIA0iFQAMABAWgCQAZgCAGgEIhiD8QAhgQAngsQAhgkANgbIATAMQgYAvgjAlQgtAwgvAMIgFAOQgUAyggAkQgxA1g/AAQggAAgRgQgAmbDdQgpAbAAAbQAAARAVAAQA0AAAwhoQgqAHgmAagAtiB2QgYghgRgLQAngBAkgoQAagdAjg/QA4hlAKgPQAng8AmgPQg8gMg/gBQhIAAgmAcQgfAXAAAkQAAAUALAMQAKAMAUAAQASAAAMgLQANgLAAgSQAMANgBASQAAAbgTAUQgWAYgmAAQgkAAgVgVQgVgVAAgjQAAhFBPguQBLgsBjAAQAnAAB7AMQB6ANAuAAQA7AAAlgOQAagKAIgNIABAMQAAAogkAZQgoAahMAAQgpAAg5gJIhmgSQgpAMggBOIg6CPQgfBJghAzQgVAggeAhQgCgYgagmgAgUCEQgLgOABgRQADgfANgaIAmhlQAEgKABgNQABgPgNgIQAQAAAjgFQAjgHAHgEIhIC4QgFAMAAALIAAADQABAGAEACQAEAEAFgBQAWAAAcghQARgTAOgYIAthzIgjAAIAJgaIAkAAIAfhPQAFgMAAgLQABgOgNgIQBUgLAJgGIg3CNIAxAAIgJAaIgyAAIg9CaQgEAIAAAJIAAAEQABAIAGAEQAGAFAHgBQA8AAAwhcIAUAMQgbA1gjAhQgqAmgrAAQgcAAgQgQQgQgPAAgbQAXgbAWgmIgUgNIgIAQIgHASQgJAWgBAWIAAAAIgQASQgqAogmAAIgHAAQgQgBgMgNgAKoCEQgNgNAAgZIAAgCIgMAOQgoAognAAQgXAAgLgOQgJgMAAgTQAAgMAEgKQglBDgxAAQgcAAgNgQQgNgPAAgbQAAg+AzhHQA2hMA1AAQAoAAAAAyIAAAJIAEgBQAJgjACgNIAegCQAYgCAHgEIhIC4QgFAMAAALIAAADQABAGAEACQAEAEAFgBQAWAAAbghQAOgRANgXIgGAPQgJAWgCAaQAZgdAWgpIgUgMIgKATIBTjTIhDgSQgjgJgVAAQgoAAgPAgQgIgMABgOQAAgXAQgOQATgQAhAAQAcAAAkAOIBDAZIAKgcQAFgKABgOQABgOgNgHQBUgMAJgFIgoBmQAOACATAAQBJAAgEgmQANAMACASQAAATgUANQgXANgqAAQgVAAgZgEIhcDrQgFALgBAKIAAAEQABAGAFADQAFAEAFgBQAYAAAdgeQAXgaASgkIAUAMQgbA0gkAjQgnAlglAAQgYAAgNgOgAHzgXQgkA+AAAoQAAAXAQAAQAUAAAcgrQAPgYAbg5QAHgWAAgVQAAgYgOAAQgaAAglBCgABHimQgLgKAAgQIAAgBQgBgPALgMQALgKAQgBIABAAQAPABAKAMQALAKgBAQQAAAQgKAKQgLALgPABQgQgBgKgLg");
	this.shape.setTransform(-0.0039,0.0366,0.2833,0.2833);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.tryit, new cjs.Rectangle(-27,-9,54.1,18.1), null);


(lib.subLogo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.logo();
	this.instance.parent = this;
	this.instance.setTransform(-32.5,-23.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.subLogo, new cjs.Rectangle(-32.5,-23.5,65,47), null);


(lib.punch = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ABvA4QgYgXABghQgBgdAWgXQAXgXAhgBQASABAQAHIAAAtQgMgRgVABIgCAAQgRABgKAMQgLAMABAPIAAADQABAQALALQAMAKAPgBQAUAAANgPIAAAtQgRAHgQAAQgfAAgYgVgAjSA9QgKgKgDgOQgCgJAAgTIAAhRIAmAAIAABMQAAATADAIQAGANAQAAQARAAAGgNQADgIAAgTIAAhMIAmAAIAABRQAAASgCAKQgDAOgKAKQgVAQgcAAQgbAAgVgQgAE7BJIAAg8Ig3AAIAAA8IgmAAIAAiRIAmAAIAAA5IA3AAIAAg5IAmAAIAACRgAAgBJIhEhYIAABYIgmAAIAAiRIAmAAIBEBYIAAAAIAAhYIAmAAIAACRgAlgBJIAAiRIA6AAQAYAAAOAMQAPAMAAAYQAAAxgzAAIgWAAIAAAwgAk6gFIAGAAQAOAAAFgCQAIgEAAgMQABgMgJgEQgFgCgOAAIgGAAg");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.punch, new cjs.Rectangle(-35.3,-7.6,70.6,15.3), null);


(lib.peach = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ABPA3QgYgWABghQAAgfAVgVQAXgYAhAAQASAAAQAHIAAAuQgNgQgUAAIgDAAQgPABgLAMQgKAMAAAOIAAAEQABAQAMAKQAMALAPgBQAUAAAMgQIAAAuQgRAGgQABQgggBgXgVgAEcBJIAAg8Ig3AAIAAA8IgmAAIAAiRIAmAAIAAA4IA3AAIAAg4IAlAAIAACRgAALBJIgJgaIgzAAIgKAaIgpAAIA5iRIAoAAIA2CRgAgHASIgQgtIAAAAIgQAtIAgAAgAjBBJIAAiRIBTAAIAAAgIgtAAIAAAYIArAAIAAAgIgrAAIAAAZIAtAAIAAAggAlABJIAAiRIA5AAQAZAAAOAMQAOAMAAAYQABAwg0AAIgWAAIAAAxgAkbgFIAHAAQANAAAGgCQAIgEAAgMQAAgMgIgEQgFgCgOAAIgHAAg");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.peach, new cjs.Rectangle(-32.1,-7.6,64.2,15.3), null);


(lib.of = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgHBwQgHgBgEgGQgEgFABgHQABgMADgIIARguQgKAHgOAAIgDAAQgPAUgYACIgDAAQgMgBgIgJQgHgJABgMQAAgXATgWQAUgZAXAAQANAAAIAKQAGAIAAAMQgBATgLATQAKgCAIgGIAIgJIgIAVIACgCQANgIAFgOIgIgEIgEAHIAlheIACgJQAAgFgFgDQAUgBAQgFIgkBaQAKgCALgFQgFAQgBAMQAAAQAKAAQANAAAJgVIAHAFQgLAagSAAQgIAAgGgFQgEAjgQAbQgRAdgTAAgAACBRQgCAFAAAFIAAABQAAAEAEAAQALAAAOgeQANgcADgcQgEgJgDgMgAhIAdQAAALAIAAQAMgBAHgLQgNgLACgRQAAgOAGgMQgTAYgDAfgAglgiQgKAOAAAQQgBAMAKAKQAMgTABgWQAAgMgIAAg");
	this.shape.setTransform(0.0191,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.of, new cjs.Rectangle(-9.6,-11.2,19.299999999999997,22.5), null);


(lib.newbub = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgmAnQgQgQAAgXQAAgWAQgQQAQgQAWAAQAXAAAQAQQAQAQAAAWQAAAXgQAQQgQAQgXAAQgWAAgQgQg");
	mask.setTransform(-79,83);

	// Layer_1
	this.instance = new lib.bg();
	this.instance.parent = this;
	this.instance.setTransform(-150,-125);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.newbub, new cjs.Rectangle(-84.5,77.5,11,11), null);


(lib.learnMore = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgbArIAAhVIA3AAIAAAPIgnAAIAAAUIAhAAIAAAOIghAAIAAAVIAnAAIAAAPg");
	this.shape.setTransform(33.275,0.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AANArIgQgiIgMAAIAAAiIgQAAIAAhVIAgAAQAJAAAGAEQAGADAEAGQADAGAAAIQAAAFgCAFQgCAEgEACQgDADgFACIATAlgAgPgEIAPAAQAGAAADgDQADgDAAgFQAAgGgDgDQgDgDgGAAIgPAAg");
	this.shape_1.setTransform(25.825,0.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgMApQgGgCgEgFQgEgEgCgFQgCgFAAgGIgBgOIABgMQAAgHACgFQACgFAEgEQAEgFAGgCQAGgCAGAAQAHAAAGACQAFACAFAFQAEAEACAFQACAFAAAHIAAAMIAAAOQAAAGgCAFQgCAFgEAEQgFAFgFACQgGACgHAAQgGAAgGgCgAgFgaQgDABgCACIgCAEIgCAHIAAAMIAAANIACAHIACAEQACACADABQACACADAAQADAAADgCIAFgDIACgEIABgHIABgNIgBgMIgBgHIgCgEIgFgDIgGgBIgFABg");
	this.shape_2.setTransform(17.7125,0.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAWArIAAgxIgQAfIgLAAIgQgfIAAAxIgRAAIAAhVIARAAIAVAtIAWgtIARAAIAABVg");
	this.shape_3.setTransform(8.975,0.525);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AASArIghg0IAAA0IgRAAIAAhVIAPAAIAhA0IAAg0IARAAIAABVg");
	this.shape_4.setTransform(-2.975,0.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AANArIgQgiIgMAAIAAAiIgQAAIAAhVIAgAAQAJAAAGAEQAGADAEAGQADAGAAAIQAAAFgCAFQgCAEgEACQgDADgFACIATAlgAgPgEIAPAAQAGAAADgDQADgDAAgFQAAgGgDgDQgDgDgGAAIgPAAg");
	this.shape_5.setTransform(-10.875,0.525);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAUArIgFgPIgdAAIgFAPIgSAAIAfhVIANAAIAfBVgAALAOIgLgeIgJAeIAUAAg");
	this.shape_6.setTransform(-18.925,0.525);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgbArIAAhVIA3AAIAAAPIgnAAIAAAUIAhAAIAAAOIghAAIAAAVIAnAAIAAAPg");
	this.shape_7.setTransform(-26.175,0.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgbArIAAhVIARAAIAABGIAmAAIAAAPg");
	this.shape_8.setTransform(-33.125,0.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.learnMore, new cjs.Rectangle(-38.9,-9.7,77.8,19.4), null);


(lib.kfc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E02132").s().p("AiQCSQg7g6AAhYQAAhXA7g6QA7g5BVgBQBVABA7A5QA9A6AABXQAABYg9A6Qg7A6hVgBQhVABg7g6gAh6h8QgzAzAABJQAABLAzAzQAxAxBJAAQBJAAAygxQAzgzAAhLQAAhJgzgzQgygyhJAAQhIAAgyAygAA2BkQgHgHgDgQIgHggQgEgQgJgGQgJgGgRAAIgqAAIAABTIgiAAIAAjMIBYAAQBGAAAAA6QABAWgPAPQgOAMgTABQAeAEAHAeIAIAlQAEAQAIAJgAgsgJIAxAAQAoAAAAgjQAAghgoAAIgxAAg");
	this.shape.setTransform(25.0948,-5.5482,0.06,0.06);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E12232").s().p("AcpOWQiqiphKjhQhHjYAajvQA6ofFmlcQHonePHAAQFSAAFOBcQAdAIAPAZQAPAZgHAdIiGJgQgFAWgSAOQgRAOgWAAIjAAAQgcAAgSgUQgTgUABgbIABgLQAHichhhcQhphjjMAAQlcAAjxEBQjrD7giGCQgiF+DwDkQDlDaGIAAQCuAACrgeQB9gWBvgjQAigLAbAYQAbAYgHAjIg7E6QgEAUgOAQQgNAOgUAHQh+AoimAcQkDArkjAAQrtAAmCl/gAr6T0QgeAAgTgYQgTgXAHgeIGh9iQAdhvgxhIQgjg0hGgbIgHgCQgYgJgMgVQgMgWAFgZIAlimQAGgYASgPQATgPAZAAMAhSAAAQAegBATAYQATAYgHAdIiJJtQgFAXgRANQgSAOgWAAIjLAAQgcAAgTgVQgTgVADgdIABgIQAIh9gwg7Qg1hDiAAAIomAAIiTKfIMTAAQAegBATAYQATAYgGAdIhNFZQgFAWgRAOQgSAOgWgBIsvAAIheGtQgUBXAvBDQAhAuA9AeIAKAFQATAIAKAUQAKATgFAUIgqC9QgFAWgRAOQgSAOgWAAgA4xT0QjaAAiTg1QiWg2h/iAQh2h3iOjkQhmikjQl9IgBAAIiMJ+QgOBCAtAyQAhAkA7AYIAIAEQAWAIALAVQALAVgFAXIgqC6QgFAXgRANQgRAOgWAAIyzAAQggAAgUgZQgTgZAGgfIAkigQAFgVAQgPQARgPAWgDIADAAQBjgLBBhOQBVhmAxjpIEQzgQAqjCihg/IgMgEQgYgJgNgWQgNgXAGgaIAlimQAFgYATgPQATgQAYABIR4AAQAegBATAYQATAYgHAdIgkClQgEASgNANQgMAOgSAFIgJADQg1ARgnAhQg2AugSBIIiYK3IAAAAIN4rhQAnghgHgmQgHgmgvgRIAAAAQgagJgOgXQgOgXAGgbIAjieQAGgYASgPQATgQAYABIQSAAQAfAAATAYQATAXgHAeIgjCgQgFAUgPAOQgQAOgUACIgIABQjSAch/BjItiLPIAAABIKbOFQBeB5BDAoQA9AkBlABQAgABATAZQAUAagHAeIglCjQgFAWgRANQgRAOgWAAg");
	this.shape_1.setTransform(-1.466,0.0017,0.06,0.06);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.kfc, new cjs.Rectangle(-26.3,-7.8,52.6,15.6), null);


(lib.intro = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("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");
	this.shape.setTransform(0,-0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.intro, new cjs.Rectangle(-45.8,-9.9,91.69999999999999,19.8), null);


(lib.honey = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AjBA2QgYgXAAghQAAgfAYgXQAYgUAgAAQAhAAAXAUQAZAXAAAfQAAAhgXAXQgYAYgigBQghABgXgYgAilgdQgMAMgBAPIAAAFQABARANALQANALAQgBQASAAALgNQAMgNgBgRQgBgPgNgMQgMgLgQAAQgQAAgMALgAESBJIAAhGIg1hLIAtAAIAbAoIAbgoIAuAAIg2BLIAABGgACDBJIAAiRIBSAAIAAAgIgtAAIAAAZIArAAIAAAfIgrAAIAAAZIAtAAIAAAggABEBJIhFhYIAABYIgmAAIAAiRIAmAAIBFBYIAAAAIAAhYIAmAAIAACRgAkRBJIAAg8Ig2AAIAAA8IgmAAIAAiRIAmAAIAAA5IA2AAIAAg5IAmAAIAACRg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.honey, new cjs.Rectangle(-36.6,-7.7,73.2,15.5), null);


(lib.drinkGlass = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.drink_base();
	this.instance.parent = this;
	this.instance.setTransform(-46,-85.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.drinkGlass, new cjs.Rectangle(-46,-85.5,92,171), null);


(lib.cowb3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AlTDMIAUg9QAUg/AAgGQAAgGgPhIIgPhHIAUiWIAKgPQAEgeBogSQBogSB7AwQB7AwBUC+QBVC9AMBpIqdAUg");
	mask.setTransform(18.5,11.1163);

	// Layer_1
	this.instance = new lib.cowboy();
	this.instance.parent = this;
	this.instance.setTransform(-45,-38.5);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.cowb3, new cjs.Rectangle(-15.5,-18.2,60.5,56.7), null);


(lib.cowb2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AEUBvQghgaiqgLQiqgLjsAkQjsAkBsgvQA1gYBzghQAehjAKgKQAKgKBGgyIBQgUIA8gUQBjgKAoAAQBQgCA5AAQBrAAAGAMQAHANA5BaIA4BWQAUCCAAAKQAAAKhkAeg");
	mask.setTransform(-0.1047,-22.625);

	// Layer_1
	this.instance = new lib.cowboy();
	this.instance.parent = this;
	this.instance.setTransform(-45,-38.5);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.cowb2, new cjs.Rectangle(-45,-38.5,90,35), null);


(lib.cowb1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ag2EmQgFgFhAgFQg9gFAAgFQAKjIAAgeQAAgXAMgwQALgyAHgIQAGgGAJgvIAPhNQAGgZAXgFIAVAAIBjgKIAyAKIAKgLQAKgMAAgHIAKgPQAYgQAGAfIAUAoIAABQIAUBQIgBAbQgDAbgGAGQgKAKgeBZIg8BQIAKBuIhCAOQgrAIgSAAQgKAAgCgCg");
	mask.setTransform(-31,13.0839);

	// Layer_1
	this.instance = new lib.cowboy();
	this.instance.parent = this;
	this.instance.setTransform(-45,-38.5);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.cowb1, new cjs.Rectangle(-45,-16.5,32.5,55), null);


(lib.click_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#54504D").s().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-150,-125,300,250);


(lib.bg_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.bg();
	this.instance.parent = this;
	this.instance.setTransform(-150,-125);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.bg_1, new cjs.Rectangle(-150,-125,300,250), null);


(lib.bars = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#E12232").s().p("AhKAQIAAgfICVAAIAAAfg");
	this.shape.setTransform(27.5,-33.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E12232").s().p("AhKBfIAAi9ICVAAIAAC9g");
	this.shape_1.setTransform(27.5,-22.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#E12232").s().p("AhKCfIAAk9ICVAAIAAE9g");
	this.shape_2.setTransform(27.5,-13.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E12232").s().p("AhKDSIAAmjICVAAIAAGjg");
	this.shape_3.setTransform(27.5,-6.525);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#E12232").s().p("AhKD2IAAnrICVAAIAAHrg");
	this.shape_4.setTransform(27.5,-1.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#E12232").s().p("AhKEMIAAoXICVAAIAAIXg");
	this.shape_5.setTransform(27.5,1.45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#E12232").s().p("AhKD1IAAnpICVAAIAAHpg");
	this.shape_6.setTransform(27.5,2.4388,1,1.1224);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#E12232").s().p("AhKEJIAAoRICVAAIAAIRg");
	this.shape_7.setTransform(27.5,1.45);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#E12232").s().p("AhKD/IAAn9ICVAAIAAH9g");
	this.shape_8.setTransform(27.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape}]},4).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6,p:{scaleY:1.1224,y:2.4388}}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_6,p:{scaleY:1,y:-0.5}}]},1).wait(129));

	// Layer_3
	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#E12232").s().p("AhKAQIAAgfICVAAIAAAfg");
	this.shape_9.setTransform(-0.5,-33.45);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#E12232").s().p("AhKBfIAAi9ICVAAIAAC9g");
	this.shape_10.setTransform(-0.5,-22.475);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#E12232").s().p("AhKCfIAAk9ICVAAIAAE9g");
	this.shape_11.setTransform(-0.5,-13.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#E12232").s().p("AhKDSIAAmjICVAAIAAGjg");
	this.shape_12.setTransform(-0.5,-6.525);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#E12232").s().p("AhKD2IAAnrICVAAIAAHrg");
	this.shape_13.setTransform(-0.5,-1.525);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#E12232").s().p("AhKEMIAAoXICVAAIAAIXg");
	this.shape_14.setTransform(-0.5,1.45);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#E12232").s().p("AhKD1IAAnpICVAAIAAHpg");
	this.shape_15.setTransform(-0.5,2.4388,1,1.1224);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#E12232").s().p("AhKEJIAAoRICVAAIAAIRg");
	this.shape_16.setTransform(-0.5,1.45);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#E12232").s().p("AhKD/IAAn9ICVAAIAAH9g");
	this.shape_17.setTransform(-0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_9}]},2).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15,p:{scaleY:1.1224,y:2.4388}}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_15,p:{scaleY:1,y:-0.5}}]},1).wait(131));

	// Layer_2
	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#E12232").s().p("AhKAQIAAgfICVAAIAAAfg");
	this.shape_18.setTransform(-27.5,-33.45);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#E12232").s().p("AhKBfIAAi9ICVAAIAAC9g");
	this.shape_19.setTransform(-27.5,-22.475);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#E12232").s().p("AhKCfIAAk9ICVAAIAAE9g");
	this.shape_20.setTransform(-27.5,-13.5);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#E12232").s().p("AhKDSIAAmjICVAAIAAGjg");
	this.shape_21.setTransform(-27.5,-6.525);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#E12232").s().p("AhKD2IAAnrICVAAIAAHrg");
	this.shape_22.setTransform(-27.5,-1.525);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#E12232").s().p("AhKEMIAAoXICVAAIAAIXg");
	this.shape_23.setTransform(-27.5,1.45);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#E12232").s().p("AhKD1IAAnpICVAAIAAHpg");
	this.shape_24.setTransform(-27.5,2.4388,1,1.1224);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#E12232").s().p("AhKEJIAAoRICVAAIAAIRg");
	this.shape_25.setTransform(-27.5,1.45);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#E12232").s().p("AhKD/IAAn9ICVAAIAAH9g");
	this.shape_26.setTransform(-27.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_18}]}).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24,p:{scaleY:1.1224,y:2.4388}}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_24,p:{scaleY:1,y:-0.5}}]},1).wait(133));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-35,-35,70,65);


(lib.and = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("ABXBWQgHgBgEgFQgDgFAAgGIABgJQgNAagUAAIgEgBQgIgBgEgGQgEgFAAgFQAKgMAKgSIgIgEQgFALgGAIQAEgTAPgVQAUgcAVAAIAAAAQAGgBAFAFQAEAEAAAGIAKgZQgQgCgwgPQgrgNgXAAQgPAAgLAEQgKAEAAAFQgDgDABgEQAAgLAIgJQALgMAXAAQAZAAAqAVQAtAXATACQAXgwAeAAIACgBQAGAAADAEQAEAEAAAGQAAAMgNANQgPAOgVAFIghBSIgCAIIAAACQABAFAFgBQAQAAASgjIAHAEQgZAwgcAAgAA8AVQgNAYAAAPQAAAJAGAAQAHAAALgRQAGgJAKgWIADgQQAAgIgGAAQgKAAgOAYgACIgmQAPgEAKgMQAJgKAAgIIAAgBQAAgDgEAAQgLAAgTAmgAgOBWQgHgBgEgGQgFgFABgHQAAgMALgWQALgXAAgGIAAgBQAAAAAAgBQAAAAAAgBQAAAAgBgBQAAAAgBAAQAAAAAAgBQgBAAAAAAQgBAAAAAAQgBAAgBAAQgLAAgQAZIgXA7IgXAAIAEgLQgOAOgPAAIgDAAQgGgBgEgFQgEgFABgHIABgIQgOAagTAAIgEgBQgIgBgFgGQgEgGABgIQAAgYATgcQAVgbAUAAQAPAAAAARIAAAEIACAAIAEgSQAMAAALgDIgbBGIgCAIIAAACQABAFAEgBQANAAAQgbIANgiQACgEAAgEQABgGgGgCQAQgBAQgFIgJAUIACAAQALgTAXgCIABAAQAGAAAGAFQAFAFAAAHQAAAJgLAWQgKAXAAAGIAAACQABAFAEAAQAKAAALgQIgBALIAAAEQgQASgQAAgAhSBIQAMgMAMgWIgIgEIgEAIIgMAeIAAAAgAiMAVQgOAYAAAPQAAAJAGAAQAIAAAKgRQAGgJALgWQACgJAAgHQAAgIgFAAQgKAAgOAYg");
	this.shape.setTransform(-0.0341,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.and, new cjs.Rectangle(-18,-8.5,36,17.1), null);


(lib.a = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AAjBJIgJgZIgzAAIgKAZIgoAAIA4iRIAoAAIA3CRgAAQATIgPguIgBAAIgOAuIAeAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.a, new cjs.Rectangle(-7.6,-7.3,15.2,14.6), null);


(lib.subbubble = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2
	this.instance = new lib.newbub();
	this.instance.parent = this;
	this.instance.setTransform(96.85,-97.1,1.2,1.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.subbubble, new cjs.Rectangle(-83.1,-247.1,360,300), null);


(lib.subbbule1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_3
	this.instance = new lib.newbub();
	this.instance.parent = this;
	this.instance.setTransform(-2,-1.9,1.728,1.728,0,0,0,-78.9,83);
	this.instance.alpha = 0.2617;
	this.instance.compositeOperation = "lighter";

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer_1
	this.instance_1 = new lib.newbub();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-2,-1.9,1.728,1.728,0,0,0,-78.9,83);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.subbbule1, new cjs.Rectangle(-124.8,-361.3,518.4,432), null);


(lib.mainText = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// kfc
	this.instance = new lib.kfc();
	this.instance.parent = this;
	this.instance.setTransform(153,51);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(55).to({_off:false},0).to({x:26.05,y:48.8,alpha:1},14,cjs.Ease.quintOut).wait(1693));

	// tryit
	this.instance_1 = new lib.tryit();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-97,52);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(55).to({_off:false},0).to({x:-30.5,y:51.75,alpha:1},14,cjs.Ease.quintOut).wait(1693));

	// honey
	this.instance_2 = new lib.honey();
	this.instance_2.parent = this;
	this.instance_2.setTransform(54.9,24.95,0.05,0.05,0,0,0,1,1);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(45).to({_off:false},0).to({regX:0,regY:0,scaleX:1.3,scaleY:1.3,y:24.9},6,cjs.Ease.get(1)).to({scaleX:1,scaleY:1,y:24.95},4).wait(1707));

	// and
	this.instance_3 = new lib.and();
	this.instance_3.parent = this;
	this.instance_3.setTransform(200.05,23);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(37).to({_off:false},0).to({x:-2.65,y:22.8},11,cjs.Ease.quintOut).wait(1714));

	// peach
	this.instance_4 = new lib.peach();
	this.instance_4.parent = this;
	this.instance_4.setTransform(-59.35,24.95,0.05,0.05,0,0,0,0,1);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(30).to({_off:false},0).to({regY:0,scaleX:1.3,scaleY:1.3,y:24.9},7,cjs.Ease.get(1)).to({scaleX:1,scaleY:1,y:24.95},4).wait(1721));

	// of
	this.instance_5 = new lib.of();
	this.instance_5.parent = this;
	this.instance_5.setTransform(174,4);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(25).to({_off:false},0).to({x:51.75,y:3.15},12,cjs.Ease.quintOut).wait(1725));

	// punch
	this.instance_6 = new lib.punch();
	this.instance_6.parent = this;
	this.instance_6.setTransform(-1.75,2.75,0.05,0.05,0,0,0,-1,1);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(19).to({_off:false},0).to({regX:0,regY:0,scaleX:1.32,scaleY:1.32,x:-1.7,y:2.7},6,cjs.Ease.get(1)).to({scaleX:0.95,scaleY:0.95,x:-1.75,y:2.75},3).to({scaleX:1,scaleY:1},3).wait(1731));

	// a
	this.instance_7 = new lib.a();
	this.instance_7.parent = this;
	this.instance_7.setTransform(-52.45,62.8);
	this.instance_7.alpha = 0;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13).to({_off:false},0).to({y:-1.2,alpha:1},5,cjs.Ease.get(1)).to({y:2.8},3).wait(1741));

	// intro
	this.instance_8 = new lib.intro();
	this.instance_8.parent = this;
	this.instance_8.setTransform(254,-22.95);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({x:-6.3,y:-22.8},16,cjs.Ease.quintOut).wait(1746));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-124,-32.8,423.9,102.89999999999999);


(lib.logoAnim = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2
	this.instance = new lib.subLogo();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.0615,1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:1},3,cjs.Ease.quadInOut).to({scaleX:0.0615,skewY:180},2,cjs.Ease.quadInOut).to({_off:true},1).wait(363));

	// Layer_1
	this.instance_1 = new lib.subLogo();
	this.instance_1.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.0615,skewY:180},4,cjs.Ease.quadInOut).to({_off:true},1).wait(4).to({_off:false,skewY:0},0).to({scaleX:1},12,cjs.Ease.quintOut).wait(352));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32.5,-40.7,65.1,81.5);


(lib.logo_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_3
	this.instance = new lib.logoAnim("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(-1.5,-1.5,0.05,0.05);
	this.instance.alpha = 0.3008;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,alpha:0,startPosition:27},17,cjs.Ease.cubicInOut).wait(567));

	// Layer_2
	this.instance_1 = new lib.logoAnim("synched",0,false);
	this.instance_1.parent = this;
	this.instance_1.setTransform(-1.5,-1.5,0.05,0.05);
	this.instance_1.alpha = 0.3008;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({_off:false},0).to({scaleX:1,scaleY:1,alpha:0,startPosition:27},17,cjs.Ease.cubicInOut).to({_off:true},546).wait(19));

	// Layer_1
	this.instance_2 = new lib.logoAnim("synched",0,false);
	this.instance_2.parent = this;
	this.instance_2.setTransform(-1.5,-1.5,0.05,0.05);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(4).to({_off:false},0).to({scaleX:1,scaleY:1,startPosition:27},17,cjs.Ease.cubicInOut).to({_off:true},525).wait(38));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-34,-25,65,47);


(lib.drinkBase = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.drinkGlass();
	this.instance.parent = this;
	this.instance.setTransform(3.5,254.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:0,y:-1.5},29,cjs.Ease.cubicOut).wait(1).to({y:-6.5},19).to({y:-1.5},24,cjs.Ease.quadInOut).wait(1).to({y:-6.5},19).to({y:-1.5},24,cjs.Ease.quadInOut).wait(1).to({y:-6.5},19).to({y:-1.5},24,cjs.Ease.quadInOut).wait(1).to({y:-6.5},19).to({y:-1.5},24,cjs.Ease.quadInOut).wait(1).to({y:-6.5},19).to({y:-1.5},24,cjs.Ease.quadInOut).wait(1).to({y:-6.5},19).to({y:-1.5},24,cjs.Ease.quadInOut).wait(134));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-46,-92,126.9,432);


(lib.cta = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{start:1,on:26,off:37});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_25 = function() {
		this.stop();
	}
	this.frame_36 = function() {
		this.stop();
	}
	this.frame_80 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(25).call(this.frame_25).wait(11).call(this.frame_36).wait(44).call(this.frame_80).wait(1));

	// Layer_8 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_4 = new cjs.Graphics().p("AnzCPIBBkdIOmAAIhHEdg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(4).to({graphics:mask_graphics_4,x:-0.025,y:0.3}).wait(77));

	// Layer_2
	this.instance = new lib.learnMore();
	this.instance.parent = this;
	this.instance.setTransform(123,0.05);
	this.instance.alpha = 0;
	this.instance._off = true;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({x:-0.1,y:-0.3,alpha:1},9,cjs.Ease.quintOut).wait(16).to({regY:-0.1,scaleX:1.1,scaleY:1.1,y:-0.35},4,cjs.Ease.get(1)).to({regY:0,scaleX:1.05,scaleY:1.05,y:-0.3},3).wait(4).to({regY:-0.1,scaleX:1.1,scaleY:1.1,y:-0.35},3,cjs.Ease.get(-1)).to({regY:0,scaleX:1,scaleY:1,y:-0.3},4,cjs.Ease.get(1)).wait(34));

	// Layer_12 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_37 = new cjs.Graphics().p("AhtEdIAAo5IDbAAIAAI5g");
	var mask_1_graphics_38 = new cjs.Graphics().p("AhwEdIAAo5IDhAAIAAI5g");
	var mask_1_graphics_39 = new cjs.Graphics().p("AiFEdIAAo5IELAAIAAI5g");
	var mask_1_graphics_40 = new cjs.Graphics().p("Ai9EdIAAo5IF7AAIAAI5g");
	var mask_1_graphics_41 = new cjs.Graphics().p("AkrEdIAAo5IJXAAIAAI5g");
	var mask_1_graphics_42 = new cjs.Graphics().p("AnMEdIAAo5IOZAAIAAI5g");
	var mask_1_graphics_43 = new cjs.Graphics().p("Ao5EdIAAo5IRzAAIAAI5g");
	var mask_1_graphics_44 = new cjs.Graphics().p("ApyEdIAAo5ITlAAIAAI5g");
	var mask_1_graphics_45 = new cjs.Graphics().p("AqGEdIAAo5IUNAAIAAI5g");
	var mask_1_graphics_46 = new cjs.Graphics().p("AqJEdIAAo5IUTAAIAAI5g");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(37).to({graphics:mask_1_graphics_37,x:-63.5,y:4}).wait(1).to({graphics:mask_1_graphics_38,x:-63.2,y:4}).wait(1).to({graphics:mask_1_graphics_39,x:-61.225,y:4}).wait(1).to({graphics:mask_1_graphics_40,x:-55.775,y:4}).wait(1).to({graphics:mask_1_graphics_41,x:-45.2,y:4}).wait(1).to({graphics:mask_1_graphics_42,x:-29.7,y:4}).wait(1).to({graphics:mask_1_graphics_43,x:-19.125,y:4}).wait(1).to({graphics:mask_1_graphics_44,x:-13.675,y:4}).wait(1).to({graphics:mask_1_graphics_45,x:-11.7,y:4}).wait(1).to({graphics:mask_1_graphics_46,x:-11.4,y:4}).wait(35));

	// Layer_13
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#2D0808").s().p("AnzCPIBBkdIOmAAIhHEdg");
	this.shape.setTransform(-0.025,0.3);
	this.shape._off = true;

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(37).to({_off:false},0).wait(44));

	// Layer_9 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_26 = new cjs.Graphics().p("AhtEdIAAo5IDbAAIAAI5g");
	var mask_2_graphics_27 = new cjs.Graphics().p("AhwEdIAAo5IDhAAIAAI5g");
	var mask_2_graphics_28 = new cjs.Graphics().p("AiFEdIAAo5IELAAIAAI5g");
	var mask_2_graphics_29 = new cjs.Graphics().p("Ai9EdIAAo5IF7AAIAAI5g");
	var mask_2_graphics_30 = new cjs.Graphics().p("AkrEdIAAo5IJXAAIAAI5g");
	var mask_2_graphics_31 = new cjs.Graphics().p("AnMEdIAAo5IOZAAIAAI5g");
	var mask_2_graphics_32 = new cjs.Graphics().p("Ao5EdIAAo5IRzAAIAAI5g");
	var mask_2_graphics_33 = new cjs.Graphics().p("ApyEdIAAo5ITlAAIAAI5g");
	var mask_2_graphics_34 = new cjs.Graphics().p("AqGEdIAAo5IUNAAIAAI5g");
	var mask_2_graphics_35 = new cjs.Graphics().p("AqJEdIAAo5IUTAAIAAI5g");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(26).to({graphics:mask_2_graphics_26,x:-63.5,y:4}).wait(1).to({graphics:mask_2_graphics_27,x:-63.2,y:4}).wait(1).to({graphics:mask_2_graphics_28,x:-61.225,y:4}).wait(1).to({graphics:mask_2_graphics_29,x:-55.775,y:4}).wait(1).to({graphics:mask_2_graphics_30,x:-45.2,y:4}).wait(1).to({graphics:mask_2_graphics_31,x:-29.7,y:4}).wait(1).to({graphics:mask_2_graphics_32,x:-19.125,y:4}).wait(1).to({graphics:mask_2_graphics_33,x:-13.675,y:4}).wait(1).to({graphics:mask_2_graphics_34,x:-11.7,y:4}).wait(1).to({graphics:mask_2_graphics_35,x:-11.4,y:4}).wait(11).to({graphics:null,x:0,y:0}).wait(35));

	// Layer_11
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E12232").s().p("AnzCPIBBkdIOmAAIhHEdg");
	this.shape_1.setTransform(-0.025,0.3);
	this.shape_1._off = true;

	var maskedShapeInstanceList = [this.shape_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(26).to({_off:false},0).to({_off:true},20).wait(35));

	// Layer_7 (mask)
	var mask_3 = new cjs.Shape();
	mask_3._off = true;
	var mask_3_graphics_15 = new cjs.Graphics().p("AhtEdIAAo5IDbAAIAAI5g");
	var mask_3_graphics_16 = new cjs.Graphics().p("AhwEdIAAo5IDhAAIAAI5g");
	var mask_3_graphics_17 = new cjs.Graphics().p("AiFEdIAAo5IELAAIAAI5g");
	var mask_3_graphics_18 = new cjs.Graphics().p("Ai9EdIAAo5IF7AAIAAI5g");
	var mask_3_graphics_19 = new cjs.Graphics().p("AkrEdIAAo5IJXAAIAAI5g");
	var mask_3_graphics_20 = new cjs.Graphics().p("AnMEdIAAo5IOZAAIAAI5g");
	var mask_3_graphics_21 = new cjs.Graphics().p("Ao5EdIAAo5IRzAAIAAI5g");
	var mask_3_graphics_22 = new cjs.Graphics().p("ApyEdIAAo5ITlAAIAAI5g");
	var mask_3_graphics_23 = new cjs.Graphics().p("AqGEdIAAo5IUNAAIAAI5g");
	var mask_3_graphics_24 = new cjs.Graphics().p("AqJEdIAAo5IUTAAIAAI5g");

	this.timeline.addTween(cjs.Tween.get(mask_3).to({graphics:null,x:0,y:0}).wait(15).to({graphics:mask_3_graphics_15,x:-63.5,y:4}).wait(1).to({graphics:mask_3_graphics_16,x:-63.2,y:4}).wait(1).to({graphics:mask_3_graphics_17,x:-61.225,y:4}).wait(1).to({graphics:mask_3_graphics_18,x:-55.775,y:4}).wait(1).to({graphics:mask_3_graphics_19,x:-45.2,y:4}).wait(1).to({graphics:mask_3_graphics_20,x:-29.7,y:4}).wait(1).to({graphics:mask_3_graphics_21,x:-19.125,y:4}).wait(1).to({graphics:mask_3_graphics_22,x:-13.675,y:4}).wait(1).to({graphics:mask_3_graphics_23,x:-11.7,y:4}).wait(1).to({graphics:mask_3_graphics_24,x:-11.4,y:4}).wait(11).to({graphics:null,x:0,y:0}).wait(46));

	// Layer_4
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#2D0808").s().p("AnzCPIBBkdIOmAAIhHEdg");
	this.shape_2.setTransform(-0.025,0.3);
	this.shape_2._off = true;

	var maskedShapeInstanceList = [this.shape_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_3;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(15).to({_off:false},0).to({_off:true},20).wait(46));

	// Layer_5 (mask)
	var mask_4 = new cjs.Shape();
	mask_4._off = true;
	var mask_4_graphics_1 = new cjs.Graphics().p("AhtEdIAAo5IDbAAIAAI5g");
	var mask_4_graphics_2 = new cjs.Graphics().p("AhwEdIAAo5IDhAAIAAI5g");
	var mask_4_graphics_3 = new cjs.Graphics().p("AiFEdIAAo5IELAAIAAI5g");
	var mask_4_graphics_4 = new cjs.Graphics().p("Ai9EdIAAo5IF7AAIAAI5g");
	var mask_4_graphics_5 = new cjs.Graphics().p("AkrEdIAAo5IJXAAIAAI5g");
	var mask_4_graphics_6 = new cjs.Graphics().p("AnMEdIAAo5IOZAAIAAI5g");
	var mask_4_graphics_7 = new cjs.Graphics().p("Ao5EdIAAo5IRzAAIAAI5g");
	var mask_4_graphics_8 = new cjs.Graphics().p("ApyEdIAAo5ITlAAIAAI5g");
	var mask_4_graphics_9 = new cjs.Graphics().p("AqGEdIAAo5IUNAAIAAI5g");
	var mask_4_graphics_10 = new cjs.Graphics().p("AqJEdIAAo5IUTAAIAAI5g");

	this.timeline.addTween(cjs.Tween.get(mask_4).to({graphics:null,x:0,y:0}).wait(1).to({graphics:mask_4_graphics_1,x:-63.5,y:4}).wait(1).to({graphics:mask_4_graphics_2,x:-63.2,y:4}).wait(1).to({graphics:mask_4_graphics_3,x:-61.225,y:4}).wait(1).to({graphics:mask_4_graphics_4,x:-55.775,y:4}).wait(1).to({graphics:mask_4_graphics_5,x:-45.2,y:4}).wait(1).to({graphics:mask_4_graphics_6,x:-29.7,y:4}).wait(1).to({graphics:mask_4_graphics_7,x:-19.125,y:4}).wait(1).to({graphics:mask_4_graphics_8,x:-13.675,y:4}).wait(1).to({graphics:mask_4_graphics_9,x:-11.7,y:4}).wait(1).to({graphics:mask_4_graphics_10,x:-11.4,y:4}).wait(14).to({graphics:null,x:0,y:0}).wait(57));

	// Layer_1
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E12232").s().p("AnzCPIBBkdIOmAAIhHEdg");
	this.shape_3.setTransform(-0.025,0.3);
	this.shape_3._off = true;

	var maskedShapeInstanceList = [this.shape_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_4;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1).to({_off:false},0).to({_off:true},23).wait(57));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-50,-14,100,28.6);


(lib.cowboy_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hat
	this.instance = new lib.cowb2();
	this.instance.parent = this;
	this.instance.setTransform(14,-18.05,1,1,11.7118,0,0,9,-17.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({regY:-17.7,rotation:14.7299,x:9.1,y:-21.1},6,cjs.Ease.quadInOut).to({regY:-17.5,rotation:0,x:9,y:-19},6).wait(33));

	// bodyHead
	this.instance_1 = new lib.cowb3();
	this.instance_1.parent = this;
	this.instance_1.setTransform(18.1,38.1,1,1,8.7398,0,0,18.1,39.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(11).to({regX:18,rotation:0,x:18,y:38},6,cjs.Ease.quadInOut).wait(39));

	// Layer_4
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#080A11").s().p("AAJA3QhCgFhGgPIgFAFQAYhHAfgNQAwgTBDAMQBQAOAOA0QAKAqhcAAIgpgCg");
	this.shape.setTransform(3.303,-20.0085);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(15).to({_off:false},0).wait(41));

	// finger
	this.instance_2 = new lib.cowb1();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-16,32,1,1,-50.1895,0,0,-27,32.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(11).to({regX:-26.9,regY:32.4,scaleY:1.0747,rotation:4.5097,x:-27.05,y:27.05},6,cjs.Ease.quadInOut).to({regX:-27,regY:32.5,scaleY:1,rotation:0,x:-27,y:31},6).wait(33));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-82,-68.7,143.5,125.2);


(lib.bubble2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.subbubble();
	this.instance.parent = this;
	this.instance.alpha = 0.6992;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.3636},4).to({scaleX:1},6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-113.4,-247.1,490.9,300);


(lib.bubble1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.subbbule1();
	this.instance.parent = this;
	this.instance.alpha = 0.6992;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleY:1.3333},4).to({scaleY:1},3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-124.8,-481.7,518.4,576);


(lib.bubbles = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bubble2
	this.instance = new lib.bubble2();
	this.instance.parent = this;
	this.instance.setTransform(10.5,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:2.8,regY:2.5,x:7.65,y:50.2},0).wait(1).to({x:2.7,y:37.7},0).wait(1).to({x:-1.6,y:24.9},0).wait(1).to({x:-5.25,y:11.95},0).wait(1).to({x:-8.15,y:-1.15},0).wait(1).to({x:-10.4,y:-14.45},0).wait(1).to({x:-11.9,y:-27.85},0).wait(1).to({x:-12.7,y:-41.35},0).wait(1).to({x:-12.8,y:-54.8},0).wait(1).to({x:-12.3,y:-68.3},0).wait(1).to({x:-11.1,y:-81.7},0).wait(1).to({x:-9.3,y:-95.05},0).wait(1).to({x:-6.9,y:-108.35},0).wait(1).to({x:-4,y:-121.5},0).wait(1).to({x:-0.6,y:-134.55},0).wait(1).to({x:3.3,y:-147.5},0).wait(1).to({x:8.4,y:-155.25},0).wait(1).to({x:12.75,y:-163.7},0).wait(1).to({x:16.55,y:-172.45},0).wait(1).to({x:19.85,y:-181.35},0).wait(1).to({x:22.65,y:-190.45},0).wait(1).to({x:24.95,y:-199.65},0).wait(1).to({x:26.7,y:-209},0).wait(1).to({x:27.8,y:-218.45},0).wait(1).to({x:28.15,y:-227.9},0).wait(1).to({x:27.55,y:-237.35},0).wait(1).to({x:25.8,y:-246.6},0).wait(1).to({x:23.65,y:-255.85},0).wait(1).to({x:21.75,y:-265.15},0).wait(1).to({x:20,y:-274.5},0).wait(1).to({x:18.3,y:-283.85},0).wait(1).to({x:16.7,y:-293.2},0).wait(1).to({x:15.2,y:-302.55},0).wait(1).to({x:13.7,y:-311.9},0).wait(1).to({x:12.25,y:-321.3},0).wait(1).to({x:10.8,y:-330.65},0).wait(1).to({x:9.35,y:-340.05},0).wait(1).to({x:7.95,y:-349.4},0).wait(1).to({x:6.5,y:-358.8},0).wait(1).to({x:5,y:-368.2},0).wait(1).to({x:3.3,y:-377.5},0).wait(1).to({x:0.5,y:-386.45},0).wait(1).to({x:-1.75,y:-395.65},0).wait(1).to({x:-3.35,y:-404.9},0).wait(1).to({x:-4.35,y:-414.3},0).wait(1).to({x:-4.75,y:-423.7},0).wait(1).to({x:-4.6,y:-433.1},0).wait(1).to({x:-3.9,y:-442.55},0).wait(1).to({x:-2.7,y:-451.85},0).wait(1).to({x:-1,y:-461.15},0).wait(1).to({x:1.1,y:-470.35},0).wait(1).to({x:3.55,y:-479.45},0).wait(1).to({x:2.5,y:-488.5},0).wait(1).to({x:-0.15,y:-497.55},0).wait(1).to({x:-2.5,y:-506.7},0).wait(1).to({x:-4.45,y:-515.9},0).wait(1).to({x:-6.1,y:-525.2},0).wait(1).to({x:-7.35,y:-534.55},0).wait(1).to({x:-8.15,y:-543.95},0).wait(1).to({x:-8.5,y:-553.4},0).wait(1).to({x:-8.25,y:-562.85},0).wait(1).to({x:-7.3,y:-572.2},0).wait(1).to({x:-5.5,y:-581.5},0).wait(1).to({x:-2.35,y:-590.6},0).wait(1).to({x:3.3,y:-597.5},0).wait(1));

	// bubble1
	this.instance_1 = new lib.bubble1();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-29.5,60);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:-2.2,regY:-2.5,x:-32.45,y:48.35},0).wait(1).to({x:-33.6,y:39.2},0).wait(1).to({x:-35.15,y:30.15},0).wait(1).to({x:-37.1,y:21.2},0).wait(1).to({x:-39.55,y:12.35},0).wait(1).to({x:-42.5,y:3.65},0).wait(1).to({x:-45.9,y:-4.85},0).wait(1).to({x:-49.85,y:-13.15},0).wait(1).to({x:-54.35,y:-21.15},0).wait(1).to({x:-59.35,y:-28.85},0).wait(1).to({x:-64.85,y:-36.2},0).wait(1).to({x:-70.85,y:-43.15},0).wait(1).to({x:-77.3,y:-49.7},0).wait(1).to({x:-84.2,y:-55.75},0).wait(1).to({x:-91.45,y:-61.4},0).wait(1).to({x:-99.05,y:-66.6},0).wait(1).to({x:-101.45,y:-74.85},0).wait(1).to({x:-103.6,y:-83.15},0).wait(1).to({x:-105.5,y:-91.55},0).wait(1).to({x:-107.15,y:-100},0).wait(1).to({x:-108.5,y:-108.5},0).wait(1).to({x:-109.65,y:-117.05},0).wait(1).to({x:-110.55,y:-125.6},0).wait(1).to({x:-111.15,y:-134.15},0).wait(1).to({x:-111.55,y:-142.75},0).wait(1).to({x:-111.7,y:-151.4},0).wait(1).to({x:-111.65,y:-160},0).wait(1).to({x:-111.35,y:-168.6},0).wait(1).to({x:-110.85,y:-177.15},0).wait(1).to({x:-110.1,y:-185.75},0).wait(1).to({x:-109.2,y:-194.3},0).wait(1).to({x:-108.05,y:-202.85},0).wait(1).to({x:-106.75,y:-211.35},0).wait(1).to({x:-105.25,y:-219.8},0).wait(1).to({x:-103.6,y:-228.25},0).wait(1).to({x:-101.75,y:-236.65},0).wait(1).to({x:-99.75,y:-245.05},0).wait(1).to({x:-97.6,y:-253.35},0).wait(1).to({x:-95.25,y:-261.65},0).wait(1).to({x:-92.8,y:-269.9},0).wait(1).to({x:-90.25,y:-278.1},0).wait(1).to({x:-87.5,y:-286.3},0).wait(1).to({x:-84.65,y:-294.4},0).wait(1).to({x:-81.7,y:-302.5},0).wait(1).to({x:-82.5,y:-316.7},0).wait(1).to({x:-83.05,y:-329.05},0).wait(1).to({x:-80.5,y:-343.05},0).wait(1).to({x:-77.25,y:-356.45},0).wait(1).to({x:-73.65,y:-369.75},0).wait(1).to({x:-69.7,y:-382.85},0).wait(1).to({x:-65.5,y:-395.85},0).wait(1).to({x:-61,y:-408.75},0).wait(1).to({x:-56.15,y:-421.6},0).wait(1).to({x:-52.95,y:-433.8},0).wait(1).to({x:-50.8,y:-448.1},0).wait(1).to({x:-49.55,y:-461.9},0).wait(1).to({x:-49.1,y:-475.65},0).wait(1).to({x:-49.6,y:-489.4},0).wait(1).to({x:-51.2,y:-501.6},0).wait(1).to({x:-53.95,y:-516.6},0).wait(1).to({x:-56.8,y:-528.5},0).wait(1).to({x:-60.65,y:-542.75},0).wait(1).to({x:-64.35,y:-556.15},0).wait(1).to({x:-68.05,y:-569.55},0).wait(1).to({x:-71.7,y:-582.5},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-154.3,-604.1,518.4000000000001,734.8);


(lib.bubblesCont = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bb3
	this.instance = new lib.bubbles("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(-95.25,224.05,0.4607,0.4607,0,0,0,0.2,0.4);
	this.instance.alpha = 0.5195;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(6).to({_off:false},0).wait(51).to({alpha:1,startPosition:51},0).to({alpha:0,startPosition:65},18).to({_off:true},1).wait(5));

	// bb2
	this.instance_1 = new lib.bubbles("synched",0,false);
	this.instance_1.parent = this;
	this.instance_1.setTransform(-95.2,224.05,0.4607,0.4607,0,0,180,-0.4,0.4);
	this.instance_1.alpha = 0.5195;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({_off:false},0).wait(54).to({alpha:1,startPosition:56},0).to({alpha:0,startPosition:65},11).to({_off:true},1).wait(1));

	// bb1
	this.instance_2 = new lib.bubbles("synched",0,false);
	this.instance_2.parent = this;
	this.instance_2.setTransform(-66.5,238.35,0.72,0.72,0,0,0,0.1,0.1);
	this.instance_2.alpha = 0.5195;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},68).wait(13));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.7,-196.6,114.19999999999999,484.6);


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
	this.frame_107 = function() {
		this.cta.gotoAndPlay("start");
	}
	this.frame_238 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(107).call(this.frame_107).wait(131).call(this.frame_238).wait(94));

	// click_btn
	this.click_btn = new lib.click_btn();
	this.click_btn.name = "click_btn";
	this.click_btn.parent = this;
	this.click_btn.setTransform(150,125);
	new cjs.ButtonHelper(this.click_btn, 0, 1, 2, false, new lib.click_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.click_btn).wait(107).to({x:450},0).wait(24).to({x:150},0).to({_off:true},108).wait(93));

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("A3bzhMAu3AAAMAAAAnDMgu3AAAg");
	this.shape.setTransform(150,125);

	this.timeline.addTween(cjs.Tween.get(this.shape).to({_off:true},239).wait(93));

	// topBars
	this.instance = new lib.bars("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(150,23);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},239).wait(93));

	// cta
	this.cta = new lib.cta();
	this.cta.name = "cta";
	this.cta.parent = this;
	this.cta.setTransform(238,200);
	this.cta.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.cta).wait(107).to({visible:true},0).to({_off:true},132).wait(93));

	// logo
	this.instance_1 = new lib.logo_1("synched",0,false);
	this.instance_1.parent = this;
	this.instance_1.setTransform(261,33);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},239).wait(93));

	// mainText
	this.instance_2 = new lib.mainText("synched",0,false);
	this.instance_2.parent = this;
	this.instance_2.setTransform(199,99);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).to({_off:true},200).wait(93));

	// cowboy
	this.instance_3 = new lib.cowboy_1("synched",0,false);
	this.instance_3.parent = this;
	this.instance_3.setTransform(136,337);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).to({y:215,startPosition:10},10,cjs.Ease.get(1)).to({y:217,startPosition:14},4).to({_off:true},206).wait(93));

	// drinkBase
	this.instance_4 = new lib.drinkBase("synched",0,false);
	this.instance_4.parent = this;
	this.instance_4.setTransform(54,138);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(161).to({mode:"single",startPosition:161},0).to({_off:true},78).wait(93));

	// Layer_28
	this.instance_5 = new lib.bubblesCont("synched",0,false);
	this.instance_5.parent = this;
	this.instance_5.setTransform(265.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(88).to({_off:false},0).to({_off:true},71).wait(173));

	// Layer_29
	this.instance_6 = new lib.bubblesCont("synched",0,false);
	this.instance_6.parent = this;
	this.instance_6.setTransform(45.15,199.15,1.2,1.2,0,0,0,-93.7,209.7);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(66).to({_off:false},0).to({_off:true},93).wait(173));

	// bubblesCont
	this.instance_7 = new lib.bubblesCont("synched",0,false);
	this.instance_7.parent = this;
	this.instance_7.setTransform(185.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(76).to({_off:false},0).to({_off:true},83).wait(173));

	// Layer_31
	this.instance_8 = new lib.bubblesCont("synched",0,false);
	this.instance_8.parent = this;
	this.instance_8.setTransform(265.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(66).to({_off:false},0).to({_off:true},71).wait(195));

	// Layer_25
	this.instance_9 = new lib.bubblesCont("synched",0,false);
	this.instance_9.parent = this;
	this.instance_9.setTransform(265.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(66).to({_off:false},0).to({_off:true},71).wait(195));

	// Layer_26
	this.instance_10 = new lib.bubblesCont("synched",0,false);
	this.instance_10.parent = this;
	this.instance_10.setTransform(45.15,199.15,1.2,1.2,0,0,0,-93.7,209.7);
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(44).to({_off:false},0).to({_off:true},93).wait(195));

	// bubblesCont
	this.instance_11 = new lib.bubblesCont("synched",0,false);
	this.instance_11.parent = this;
	this.instance_11.setTransform(185.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(54).to({_off:false},0).to({_off:true},83).wait(195));

	// Layer_22
	this.instance_12 = new lib.bubblesCont("synched",0,false);
	this.instance_12.parent = this;
	this.instance_12.setTransform(265.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(44).to({_off:false},0).to({_off:true},71).wait(217));

	// Layer_23
	this.instance_13 = new lib.bubblesCont("synched",0,false);
	this.instance_13.parent = this;
	this.instance_13.setTransform(45.15,199.15,1.2,1.2,0,0,0,-93.7,209.7);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(22).to({_off:false},0).to({_off:true},93).wait(217));

	// bubblesCont
	this.instance_14 = new lib.bubblesCont("synched",0,false);
	this.instance_14.parent = this;
	this.instance_14.setTransform(185.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(32).to({_off:false},0).to({_off:true},83).wait(217));

	// Layer_21
	this.instance_15 = new lib.bubblesCont("synched",0,false);
	this.instance_15.parent = this;
	this.instance_15.setTransform(265.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(22).to({_off:false},0).to({_off:true},71).wait(239));

	// Layer_20
	this.instance_16 = new lib.bubblesCont("synched",0,false);
	this.instance_16.parent = this;
	this.instance_16.setTransform(45.15,199.15,1.2,1.2,0,0,0,-93.7,209.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).to({_off:true},93).wait(239));

	// bubblesCont
	this.instance_17 = new lib.bubblesCont("synched",0,false);
	this.instance_17.parent = this;
	this.instance_17.setTransform(185.2,199.1,1,1,0,0,0,-93.7,209.7);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(10).to({_off:false},0).to({_off:true},83).wait(239));

	// bg
	this.instance_18 = new lib.bg_1();
	this.instance_18.parent = this;
	this.instance_18.setTransform(150,125);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).to({_off:true},239).wait(93));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-163.4,600,641.4);
// library properties:
lib.properties = {
	id: 'D98ADC66E0D0174996748FF0045F62BB',
	width: 300,
	height: 250,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/bg.jpg?1561047954614", id:"bg"},
		{src:"images/cowboy.png?1561047954614", id:"cowboy"},
		{src:"images/drink_base.png?1561047954614", id:"drink_base"},
		{src:"images/logo.png?1561047954614", id:"logo"}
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
an.compositions['D98ADC66E0D0174996748FF0045F62BB'] = {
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