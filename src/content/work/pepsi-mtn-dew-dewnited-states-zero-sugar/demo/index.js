(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


// symbols:



(lib.bannerPiecesMore = function() {
	this.initialize(img.bannerPiecesMore);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,250);


(lib.bgTop1 = function() {
	this.initialize(img.bgTop1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,250);


(lib.bottle1 = function() {
	this.initialize(img.bottle1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,74,228);


(lib.bottle2 = function() {
	this.initialize(img.bottle2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,56,173);


(lib.bottle3 = function() {
	this.initialize(img.bottle3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,56,173);


(lib.bottlesWhite = function() {
	this.initialize(img.bottlesWhite);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,170,245);


(lib.redTip = function() {
	this.initialize(img.redTip);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,39,22);


(lib.stripRight = function() {
	this.initialize(img.stripRight);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,250);// helper functions:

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


(lib.whiteBottles_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.bottlesWhite();
	this.instance.parent = this;
	this.instance.setTransform(-85,-122.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.whiteBottles_Layer_1, null, null);


(lib.t1f_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAlAgQgJAAgFgFQgFgFAAgWQAAgVAFgFQAGgGAIAAQAIgBAFAFQAGAGAAAIIgMAAIABgCQAAgHgIAAQgDAAgCADQgGAUAGAVQACADADgBIABAAQADAAACgCQACgDgBgDIAAgKIgHAAIAAgHIATAAIAAARIAAADQgBAGgFAFQgFAEgFAAIgDgBgADCAgQgIAAgGgFQgFgFAAgWQAAgVAFgFQAHgGAIAAQAHgBAFAFQAGAGAAAIIgLAAQAAgEgCgDQgGgFgFAGQgFAUAFAVIAAABQAGAFAFgGQACgCAAgEIALAAQAAAJgGAFQgFAEgHAAIgBgBgAFLAgIgTAAIAAg/IATAAQAIgBAGAGQAFAFAAAVQAAAVgFAGQgFAFgHAAIgCAAgAFDAXIAHAAQAEAAACgDQAEgKgBgKQABgJgEgLQgCgCgEAAIgHAAgAgXAgIgSAAIAAg/IASAAQAJgBAFAGQAGAFAAAVQAAAVgGAGQgEAFgHAAIgDAAgAgeAXIAHAAQADAAADgDQAEgKgCgKQACgJgEgLQgDgCgDAAIgHAAgAElAgIgKgaIgGAAIAAAaIgMAAIAAg/IATAAQAJAAAGAIQAFAHgCAIQgBAIgHADIALAdgAEVgDIAHAAQAHAAAAgJQAAgKgHAAIgHAAgAD5AgIgDgNIgRAAIgDANIgMAAIASg/IALAAIASA/gAD0AKIgHgaIgGAaIANAAgACDAgIAAg2IgMAAIAAgJIAkAAIAAAJIgMAAIAAA2gABVAgIAAg/IAfAAIAAAJIgTAAIAAASIARAAIAAAIIgRAAIAAAcgABAAgIAAg/IAMAAIAAA/gAg/AgIAAg/IAMAAIAAA/gAhPAgIgDgNIgRAAIgDANIgMAAIASg/IALAAIASA/gAhUAKIgHgaIgGAaIANAAgAiUAgIAAg/IASAAIAGAAQAHABAEAGQADAFgBAHQABADgBADQgBAGgFAEQgGAEgHgBIgHAAIAAAZgAiJgBIAHAAQAIAAAAgLQAAgKgIAAIgHAAgAi6AgIAAg/IAeAAIAAAJIgTAAIAAASIARAAIAAAIIgRAAIAAATIATAAIAAAJgAjOAgIgJgaIgHAAIAAAaIgLAAIAAg/IASAAQAKAAAGAIQAEAHgBAIQgCAIgGADIALAdgAjegDIAHAAQAIAAAAgJQAAgKgIAAIgHAAgAkWAgIAAg/IASAAIAGAAQAHABAEAGQAEAGgCAGQABADgBADQgBAGgFAEQgGAEgHgBIgGAAIAAAZgAkKgBIAGAAQAIAAAAgLQAAgKgIAAIgGAAgAlQABIAAgLIgKAGIgDgGIAKgFIgKgEIADgGIAKAFIAAgLIAIAAIgBALIAKgFIAEAGIgKAEIAKAFIgEAGIgKgGIABALg");
	this.shape.setTransform(0.025,0.0008);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1f_Layer_1, null, null);


(lib.t1e_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgiBYIANg9IgzAcIgLgfIAzgYIgqgXIAYggIAoAcIAKg8IAjAAIgNA8IAygcIAMAgIg0AXIAqAYIgYAfIgngcIgKA9g");
	this.shape.setTransform(24.0361,-5.8089,0.2012,0.2012);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AjlGkQgxgsgThFQgShDAEhTQAFhRAPhMQAPhLAbhRQAahRAvhGQAshDBDgtQBBgsBbAAQBbAAAwAsQAxAsATBEQASBEgEBTQgDBOgPBOQgPBKgcBTQgcBTguBDQguBGhBArQhCAshaAAQhbAAgwgsgAADkCQgXAegSApQgSArgNAzQgMAtgKAwQgLA6gFAlQgGAzACAqQABArANAcQAMAcAeAAQAeAAAXgcQAXgeASgpQASgqANgzQAPg6AHglQAIgpAHg0QAHgygCgsQgBgpgNgeQgMgbgeAAQgeAAgXAbg");
	this.shape_1.setTransform(14.1174,0.5879,0.2012,0.2012);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AjlGkQgxgsgThFQgShDAEhTQAFhRAPhMQAPhKAbhSQAchTAthEQAuhEBBgsQBBgsBbAAQBbAAAwAsQAxAsATBEQASBGgEBRQgEBPgOBNQgPBKgcBTQgcBSguBEQguBGhBArQhCAshaAAQhbAAgwgsgAADkCQgXAegSApQgSArgNAzQgNAxgJAsQgKAzgGAsQgGA3ACAmQABAqANAdQAMAcAeAAQAeAAAXgcQAXgeASgpQAQglAPg4QAPg6AHglQAIgpAHg0QAHgygCgsQgBgqgNgdQgMgbgeAAQgeAAgXAbg");
	this.shape_2.setTransform(0.8124,0.5879,0.2012,0.2012);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AiPG9ICAqPIiZBkIg7icIEWiyICxAAIivN5g");
	this.shape_3.setTransform(-10.3114,0.5929,0.2012,0.2012);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AhsGrIAQhPQg5gCgpgXQgpgVgYgdIBjhxQARAWAaAOQAaAOAcAAQAcAAAWgSQAWgTAGgfQAGgggTgUQgRgTgogWQgYgNgVgRQgVgQgOgVQgOgXgEgdQgFgeAJgqQAIgrAUglQAUgkAagZQAYgYAhgRQAfgPAfgHIAQhQIA9AAIgOBKQAxACAmARQAlATAVAdIhjBuQgNgUgVgLQgUgKgZAAQgaAAgWAPQgXAQgHAlQgCARACALQACALAIAKQALALALAIQANAJAUAKQAXAMATAOQAVAOASAYQAQAXAHAfQAHAfgIAsQgJAtgUAkQgRAigcAdQgaAaghARQggARghAHIgRBUg");
	this.shape_4.setTransform(-20.9777,-1.4589,0.2012,0.2012);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1e_Layer_1, null, null);


(lib.t1d_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#A9D046").s().p("AirErIBeniIhtAAIAWhzIFfAAIgWBzIhuAAIhdHig");
	this.shape.setTransform(8.8531,-0.0688,0.2012,0.2012);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A9D046").s().p("AjKEqIB1pUIEgAAIgXB3IigAAIgWB2ICSAAIgWBuIiSAAIgZCAICpAAIgYB5g");
	this.shape_1.setTransform(0.0626,-0.0688,0.2012,0.2012);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A9D046").s().p("AiGEiQgpgXgWgoQgWgogGg6QgFg8AOhEQANhEAcg7QAcg5AmgqQAngqAvgXQAugWA1AAQA8AAAlAUQAmAWARAeIhdBjQgWgqg1AAQgcAAgXAOQgXAQgSAZQgSAYgNAjQgNAggIAmQgHAlgBAjQAAAiAIAZQAIAZARAPQARAQAcAAQAdAAAUgNIAWhvIhAAAIAWh1IC3AAIg+E9QgiAWgrAOQgqANg3AAQg4AAgogXg");
	this.shape_2.setTransform(-8.472,-0.094,0.2012,0.2012);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1d_Layer_1, null, null);


(lib.t1c_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AjoGpQgxgtgThFQgThFAFhTQAEhSAPhNQAQhNAbhQQAbhTAuhGQAvhFBCgsQBCgtBbAAQBbAAAyAtQAxAsATBFQATBDgEBWQgDBQgQBNQgOBKgdBVQgdBVgtBDQguBFhDAtQhCAshbAAQhdAAgwgsgAACkEQgWAcgTAsQgSArgNAzQgLApgLA1QgIApgIA4QgHAxACAsQACAqAMAdQAMAdAfAAQAfAAAXgdQAXgcASgrQARgoAPg1QANg3AJgqQAKg0AFgqQAHgygCgsQgCgsgMgcQgMgcgfAAQgeAAgYAcg");
	this.shape.setTransform(7.0277,-0.1041,0.2012,0.2012);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AkKGSQhCg5gBh0IC5g2QABAsATAgQASAgApAAQAwAAAegnQAegmAMg5QAOhHghghQggghg2ABQgnAAg2ALQg3AMgnAQIB3n+IHIAAIgiCwIkfAAIgkCbQAPgFAVgEQASgEARgBQA+AAArAVQArAUAaAlQAZAlAHAzQAHAzgNBCQgPBPgiA8QghA6gvAqQgwAog3ATQg3AUg7gBQhoAAhAg5g");
	this.shape_1.setTransform(-7.0464,0.087,0.2012,0.2012);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1c_Layer_1, null, null);


(lib.t1b_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#A9D046").s().p("AigEqIB1pUICIAAIhcHYICfAAIgYB8g");
	this.shape.setTransform(9.2439,-0.0892,0.2012,0.2012);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A9D046").s().p("AigErIB1pVICIAAIhcHYICgAAIgZB9g");
	this.shape_1.setTransform(1.3787,-0.0892,0.2012,0.2012);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A9D046").s().p("ABZErIgEhtIiFAAIguBtIiHAAIEFpUICqAAIAcJUgAgMBVIBlAAIABj9IgDAAg");
	this.shape_2.setTransform(-8.2014,-0.0892,0.2012,0.2012);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1b_Layer_1, null, null);


(lib.t1a_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#A9D046").s().p("AirErIBeniIhtAAIAWhzIFfAAIgWBzIhuAAIhdHig");
	this.shape.setTransform(25.5436,-0.1188,0.2012,0.2012);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A9D046").s().p("AiIEjQglgWgXgrQgWgogGg7QgGg7AOhEQANhFAdg6QAdg7AmgpQAmgoAvgYQAvgXA0AAQA8ABAjAVQAkAWATAfIhcBiQgMgVgQgLQgRgLgdAAQgbAAgWAOQgWAOgTAZQgSAYgOAjQgNAjgIAlQgHAnAAAhQAAAiAJAZQAJAZARAPQASAOAbABQAaAAAXgOQAXgOAPgSIA5BdQgfAjgtAXQgsAXg8AAQg2AAglgXg");
	this.shape_1.setTransform(16.0582,-0.1188,0.2012,0.2012);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A9D046").s().p("AjKEqIB1pTIEgAAIgYB3IifAAIgWB1ICSAAIgWBuIiSAAIgZCAICpAAIgYB5g");
	this.shape_2.setTransform(7.4798,-0.1188,0.2012,0.2012);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#A9D046").s().p("AigEqIB1pTICIAAIhdHXIChAAIgZB8g");
	this.shape_3.setTransform(-0.5615,-0.1188,0.2012,0.2012);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#A9D046").s().p("AifEqIB0pUICIAAIhcHXICfAAIgYB9g");
	this.shape_4.setTransform(-8.0898,-0.1188,0.2012,0.2012);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#A9D046").s().p("AiYEjQgmgVgWgrQgVgpgFg6QgEg7ANhFQAPhIAag6QAbg4AmgqQAngqAtgVQAvgXA1ABQA2gBAmAXQAlAWAXApQAVAoAFA6QAFA7gOBHQgNBDgcA9QgbA5gnAqQgmArguAVQguAYg2gBQg1ABgmgYgAgGipQgUAPgQAXQgPAXgNAjQgMAggIApQgHAigCAlQgBAjAHAXQAGAXAPAQQAPAOAWAAQAYAAASgOQAUgQAQgXQAQgaAMggQAMggAIgnQAIgpABggQAAgigGgYQgHgXgOgPQgPgOgWAAQgWAAgUAOg");
	this.shape_5.setTransform(-16.4029,-0.1188,0.2012,0.2012);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#A9D046").s().p("AiIEkQglgXgXgqQgWgpgGg7QgGg7AOhEQANhGAdg5QAdg7AmgpQAmgpAvgXQAvgWA0AAQA8gBAkAWQAjAWATAfIhcBjQgMgWgQgLQgRgMgcAAQgcAAgWAPQgWAOgTAZQgSAXgOAkQgNAjgIAlQgHAnAAAiQAAAhAJAZQAJAaARAOQASAOAbAAQAaAAAXgNQAXgOAPgSIA5BdQgfAjgtAYQgsAXg8AAQg2AAglgXg");
	this.shape_6.setTransform(-25.1588,-0.1188,0.2012,0.2012);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1a_Layer_1, null, null);


(lib.states_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhbEQQgigGgZgJQgdgJgZgPQgZgNgTgSIB1htQAJALAMAIQANAIAOAGQAPAGAMACQAOAEAMAAQAaAAAPgJQAPgIAAgRQAAgNgNgKQgMgKgjgMQgdgJgYgMQgZgLgSgRQgTgQgJgXQgLgXAAgiQAAgoARgjQAQgjAggaQAfgaAqgOQAqgOAyAAQAdAAAbAFQAaAEAaAJQAaAKATAKQAUAMAPAPIhuBqQgNgPgUgJQgTgJgbAAQgVAAgQAJQgRAJgBASQABAPAOAIQAPAIAaAJQAiALAbAOQAbAPASASQASASAKAXQAKAYAAAdQAAAygWAkQgWAkgiAWQgkAWgpALQgoAKgnAAQgeAAgggFg");
	this.shape.setTransform(145.25,0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AjZEGIBdoLIFWAAIgaCPIi1AAIgJAyICtAAIgXCFIitAAIgJA2IDKAAIgZCPg");
	this.shape_1.setTransform(89.2,0.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AiiEGIBCl7IiEAAIAaiQIGvAAIgaCQIiAAAIhDF7g");
	this.shape_2.setTransform(35.475,0.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AB4EGIgMhQIiqAAIgrBQIi/AAIFAoLIC1AAIBdILgAADAzIBaAAIgPiGg");
	this.shape_3.setTransform(-33.2,0.025);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AijEGIBEl7IiGAAIAbiQIGwAAIgbCQIiAAAIhDF7g");
	this.shape_4.setTransform(-84.7,0.025);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhbEQQgigGgagJQgcgJgagPQgYgNgTgSIB1htQAJALANAIQALAHAPAHQAPAFANADQANAEANAAQAZAAAPgJQAPgIAAgRQABgNgNgKQgNgKgjgMQgbgIgagNQgXgLgUgRQgTgQgJgXQgLgYAAghQABgpAQgiQAQgjAggaQAfgaAqgOQAqgOAyAAQAdAAAbAFQAaAEAaAJQAdAKAQAKQAUAMAPAPIhtBqQgNgOgVgKQgTgJgbAAQgVAAgQAJQgRAJAAASQAAAPAOAIQAQAJAZAIQAhAKAcAPQAbAPASASQATASAJAXQAKAYAAAdQAAAygWAkQgXAlgiAVQgjAXgoAKQgqAKgmAAQgeAAgggFg");
	this.shape_5.setTransform(-145.2,0.025);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AhbEQQgigGgZgJQgdgJgZgPQgZgNgTgSIB1htQAJALAMAIQANAIAOAGQAPAGAMACQAOAEAMAAQAaAAAPgJQAPgIAAgRQAAgNgNgKQgMgKgjgMQgdgJgYgMQgZgLgSgRQgTgQgJgXQgLgXAAgiQAAgoARgjQAQgjAggaQAfgaAqgOQAqgOAyAAQAdAAAbAFQAaAEAaAJQAaAKATAKQAUAMAPAPIhuBqQgNgPgUgJQgTgJgbAAQgVAAgQAJQgRAJgBASQABAPAOAIQAPAIAaAJQAiALAbAOQAbAPASASQASASAKAXQAKAYAAAdQAAAygWAkQgWAkgiAWQgkAWgpALQgoAKgnAAQgeAAgggFg");
	this.shape_6.setTransform(145.25,0.025);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AjZEGIBdoLIFWAAIgaCPIi1AAIgJAyICtAAIgXCFIitAAIgJA2IDKAAIgZCPg");
	this.shape_7.setTransform(89.2,0.025);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AiiEGIBCl7IiEAAIAaiQIGvAAIgaCQIiAAAIhDF7g");
	this.shape_8.setTransform(35.475,0.025);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AB4EGIgMhQIiqAAIgrBQIi/AAIFAoLIC1AAIBdILgAADAzIBaAAIgPiGg");
	this.shape_9.setTransform(-33.2,0.025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AijEGIBEl7IiGAAIAbiQIGwAAIgbCQIiAAAIhDF7g");
	this.shape_10.setTransform(-84.7,0.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AhbEQQgigGgagJQgcgJgagPQgYgNgTgSIB1htQAJALANAIQALAHAPAHQAPAFANADQANAEANAAQAZAAAPgJQAPgIAAgRQABgNgNgKQgNgKgjgMQgbgIgagNQgXgLgUgRQgTgQgJgXQgLgYAAghQABgpAQgiQAQgjAggaQAfgaAqgOQAqgOAyAAQAdAAAbAFQAaAEAaAJQAdAKAQAKQAUAMAPAPIhtBqQgNgOgVgKQgTgJgbAAQgVAAgQAJQgRAJAAASQAAAPAOAIQAQAJAZAIQAhAKAcAPQAbAPASASQATASAJAXQAKAYAAAdQAAAygWAkQgXAlgiAVQgjAXgoAKQgqAKgmAAQgeAAgggFg");
	this.shape_11.setTransform(-145.2,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.states_Layer_1, null, null);


(lib.star1_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.stripRight, null, new cjs.Matrix2D(1,0,0,1,-272.2,-106.6)).s().p("AkVEXIAAk/IIrjuIAAItg");
	this.shape.setTransform(0,-0.0375);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.star1_Layer_1, null, null);


(lib.st8_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-229.5,-116.1)).s().p("AjBCzQgtgQABgvQABguANguQADAAADgDQAGgHAIgFIACgEIACAAIAAAJIAAgKQADgBABgCIAAgBIAYgLIACgFIAUgJIADgFIAYgNIADgEIAFgCQAJgKANgGIANgNIAEgCQAGgGAJgEIAHgIIABgDICuhaIABAAIALgGIABABIAFAAIAjAOIAGAGIAiAWQANAZAFAcQAcCbhtBnQgOANgTAFQhjAWhlABIgDAAQg5AAg0gTg");
	this.shape.setTransform(0.035,-0.0119);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.st8_Layer_1, null, null);


(lib.st7_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-226,-99)).s().p("Ai4i4IEhAAIhQBkICWg8IhaCMIBagyIAKAUIldCzIAAAog");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.st7_Layer_1, null, null);


(lib.st6_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-76.3,-207.6)).s().p("An1GoIhFjhIRrptIAKHLIrGGDg");
	this.shape.setTransform(-0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.st6_Layer_1, null, null);


(lib.st5_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-128,-141.6)).s().p("AiQifIEhivIAAIFIhlA4IAAgCIiyBig");
	this.shape.setTransform(-0.0375,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.st5_Layer_1, null, null);


(lib.st4_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-92.5,-162.5)).s().p("AjbhrIGtkEIAKHtIm3Dyg");
	this.shape.setTransform(-0.0125,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.st4_Layer_1, null, null);


(lib.st3_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-106.5,-116.1)).s().p("AlngzIH6kwIDVAAIAAEVIrPGyg");
	this.shape.setTransform(0,-0.0125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.st3_Layer_1, null, null);


(lib.st2_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-95.8,-95.7)).s().p("Aj8iXIH5AAIn5Evg");
	this.shape.setTransform(-0.0125,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.st2_Layer_1, null, null);


(lib.st1_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-25.7,-96.8)).s().p("AkBiYIIDAAIoDEyg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.st1_Layer_1, null, null);


(lib.Scene_1_border = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// border
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#080A11").ss(1,1,1).p("A3bzhMAu3AAAMAAAAnDMgu3AAAg");
	this.shape.setTransform(150,125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(791));

}).prototype = p = new cjs.MovieClip();


(lib.Scene_1_bg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#98C623").s().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	this.shape.setTransform(150,125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(791));

}).prototype = p = new cjs.MovieClip();


(lib.rs4_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.stripRight, null, new cjs.Matrix2D(1,0,0,1,-280.2,-238.5)).s().p("AjFBzIGLjlIAADlg");
	this.shape.setTransform(0.0125,0.0125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.rs4_Layer_1, null, null);


(lib.rs3_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.stripRight, null, new cjs.Matrix2D(1,0,0,1,-275.8,-233.2)).s().p("AjxCoIAAlOIHjAAIAABpImLDlg");
	this.shape.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.rs3_Layer_1, null, null);


(lib.rs2_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.stripRight, null, new cjs.Matrix2D(1,0,0,1,-218,-202)).s().p("AszCRIC0khIWzAAIAAEhg");
	this.shape.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.rs2_Layer_1, null, null);


(lib.rs1_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.stripRight, null, new cjs.Matrix2D(1,0,0,1,-164.5,-168.9)).s().p("A1KHcIAAu3MAhqAAAIAACEIIrAAIAAIRI2zAAIi1Eig");
	this.shape.setTransform(14.525,60.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.rs1_Layer_1, null, null);


(lib.redTip_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.redTip();
	this.instance.parent = this;
	this.instance.setTransform(-20,-11);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.redTip_Layer_1, null, null);


(lib.p7_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bannerPiecesMore, null, new cjs.Matrix2D(1,0,0,1,-272,-132.5)).s().p("AkhBBIKTlnIhaIMIqJBBg");
	this.shape.setTransform(36.2,39);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.p7_Layer_1, null, null);


(lib.p6_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bannerPiecesMore, null, new cjs.Matrix2D(1,0,0,1,-282.7,-90.1)).s().p("AmZiPIJGlHID8HEItRHpg");
	this.shape.setTransform(37,68.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.p6_Layer_1, null, null);


(lib.p5_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bannerPiecesMore, null, new cjs.Matrix2D(1,0,0,1,-263.2,-42.2)).s().p("AlumlILeAAIAAGuIreGdg");
	this.shape.setTransform(38.75,42.175);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.p5_Layer_1, null, null);


(lib.p4_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bannerPiecesMore, null, new cjs.Matrix2D(1,0,0,1,-176.5,-116.5)).s().p("Al6sUIKRl4IBkAAIgPftIrZEsg");
	this.shape.setTransform(38,116.525);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.p4_Layer_1, null, null);


(lib.p3_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bannerPiecesMore, null, new cjs.Matrix2D(1,0,0,1,-155.5,-19.1)).s().p("AlHi+IKPAAIqIF9g");
	this.shape.setTransform(32.75,19.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.p3_Layer_1, null, null);


(lib.p2_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bannerPiecesMore, null, new cjs.Matrix2D(1,0,0,1,-37,-136.5)).s().p("AlxmAILjm4IAyS5ItHG4g");
	this.shape.setTransform(37,70.65);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.p2_Layer_1, null, null);


(lib.p1_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bannerPiecesMore, null, new cjs.Matrix2D(1,0,0,1,-33.5,-22.5)).s().p("AlOjgIKdAKIqTG3g");
	this.shape.setTransform(33.5,22.525);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.p1_Layer_1, null, null);


(lib.overlay1_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-170.8,-44.1,-84.6,23.4).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape.setTransform(36.775,47.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-169.8,-43.7,-83.5,23.9).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_1.setTransform(36.775,47.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-166.9,-42.7,-80.3,25.1).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_2.setTransform(36.775,47.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-161.8,-41,-74.8,27.2).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_3.setTransform(36.775,47.4);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-154.8,-38.6,-67.2,30.1).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_4.setTransform(36.775,47.4);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-145.8,-35.5,-57.4,33.8).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_5.setTransform(36.775,47.4);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-134.9,-31.7,-45.5,38.3).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_6.setTransform(36.775,47.4);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-121.9,-27.3,-31.4,43.6).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_7.setTransform(36.775,47.4);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-106.9,-22.1,-15.1,49.9).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_8.setTransform(36.775,47.4);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-89.9,-16.3,3.4,56.8).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_9.setTransform(36.775,47.4);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-70.9,-9.7,24.1,64.7).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_10.setTransform(36.775,47.4);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-50.4,-2.7,46.4,73.1).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_11.setTransform(36.775,47.4);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-31.4,3.8,67,80.9).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_12.setTransform(36.775,47.4);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],-14.4,9.6,85.5,87.9).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_13.setTransform(36.775,47.4);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],0.6,14.8,101.8,94.1).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_14.setTransform(36.775,47.4);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],13.6,19.3,115.9,99.5).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_15.setTransform(36.775,47.4);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],24.5,23.1,127.9,104).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_16.setTransform(36.775,47.4);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],33.5,26.1,137.6,107.7).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_17.setTransform(36.775,47.4);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],40.5,28.6,145.2,110.6).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_18.setTransform(36.775,47.4);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],45.5,30.3,150.7,112.7).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_19.setTransform(36.775,47.4);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],48.5,31.3,153.9,113.9).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_20.setTransform(36.775,47.4);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.lf(["rgba(255,255,255,0)","#FFFFFF","rgba(255,255,255,0)"],[0,0.533,1],49.5,31.7,155,114.3).s().p("AsVC8IDUl7IVXAAIjXGAg");
	this.shape_21.setTransform(36.775,47.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[]},1).wait(38));

}).prototype = p = new cjs.MovieClip();


(lib.nited_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#97CA3E").s().p("AsoLOIF42bIJUAAQB7AAB4AhQB5AiBcBIQBeBLA1BzQA1B1gOCnQgQC9hPCYQhPCYiABsQh/BqimA6QimA5i8AAgAj0E7ICZAAQBbAABIggQBIggAzgzQA0g0AdhCQAdhEAGhFQAEg4gMgwQgMgwggglQgggig0gXQg1gVhJAAIh9AAg");
	this.shape.setTransform(232.912,-0.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#97CA3E").s().p("AqPLSIFw2jIOvAAIhkGJIn0AAIgjCLIHdAAIheFuIncAAIgmCXIIQAAIhkGKg");
	this.shape_1.setTransform(103.65,-0.25);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#97CA3E").s().p("AoiLSIEJwWIltAAIBnmNISmAAIhnGNIlhAAIkIQWg");
	this.shape_2.setTransform(-4.575,-0.25);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#97CA3E").s().p("AmlLSIFw2jIHbAAIlwWjg");
	this.shape_3.setTransform(-117.85,-0.25);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#97CA3E").s().p("AALLSIjlrLIgIAAIioLLInLAAIDouNICIi9IHPlZIDoLvIAIAAICxrvIHLAAIlwWjg");
	this.shape_4.setTransform(-228.425,0.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.nited_Layer_1, null, null);


(lib.mtndew_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#EB1C2D").s().p("AmzBIQAWhDAGgbQAFgVADghIDZhmQgXAtgFAKQgLAZgRA3IhUELIACgBIEPnPID/h3Ih/GLIACgBIDplMQArg9AVgnQATgjADgSIC4hWQgqAtgvA9QgnAygdAqImeJUIjlBsICZnZIgCAAIlEIqIjCBag");
	this.shape.setTransform(55.225,-19.9);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EB1C2D").s().p("Ak0FyQgJggAghkIBOj0QAghlAjg0QAmg4A9gdIEYiDQA9gcAJAiQAJAfggBlIg8C+Ik1CPIgSA6QgKAiAEAKQAFAKAXgKICxhTQAcgNARgMQAUgPAbgaIg9CbIlvCsQgcANgRAAQgUAAgFgTgABkjPIhMAkQgPAHgJAOQgJAOgIAbIgcBVICBg9IAahUQAJgbgCgJQgBgFgFAAQgEAAgHADg");
	this.shape_1.setTransform(-22.05,16.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#EB1C2D").s().p("AlAFjIAlheICIldQAYg7AIgfQAHgggFgRIFuiqQBPglAOApQAOAogtCEIhSEOQgSA7gwAtQgtAqhSAmImEC2QAPgbANghgACBjcIhTAlIiFFkIBjguQAXgLALgQQAKgQAPgrIBHjQQAPgsgDgKQgBgEgFAAQgHAAgMAFg");
	this.shape_2.setTransform(-79.8679,44.6224);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#046937").s().p("AkKDaIEVmQICBg8IhnE9IABAAIDIlrICCg9IhjE5QgPAsgEATQgEAOgCAXIiSBEIATglQAGgNANgoIA4i0IgBAAIimExIiOBCIBUkJIgBAAIifDhQgaAkgQAeQgNAYgCAMIh1A3QAyg4AzhMg");
	this.shape_3.setTransform(-80.1,-4.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#046937").s().p("AjMDsQAMgaAMgmIBIjgQAMgnADgVQACgMgBgSICAg8IgKAqIABgBQAZgxAVgJIBkgvQArgUAIAfQAHAdgXBJIg2CpQgMAmgDAVQgCAMAAASIiWBHQANgZAGgOQAMgZAMgmIBBjMQAGgUgCgFQgCgGgMAGIgtAVQgLAFgHAKQgHAKgGATIhBDMQgMAngDAVQgCAMABASIiYBHQAOgaAGgNg");
	this.shape_4.setTransform(-0.9578,-40.7383);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#046937").s().p("AiVCmIBBjMIgmASIAahSIAmgSIAbhVIB9g/IgdBaIBjguIgZBSIhjAuIhFDbQgHAVACAEQADAFAQgIIArgUQAYgLAZgaIgmBlIibBJQgQAHgKAAQgnAAAghng");
	this.shape_5.setTransform(-30.6956,-30.5643);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("Aw/IJIBkkMIlgCTQBVhbDmk9QBzifBiiNIGXi/IAbhUID6h+IgeBfIHYjbIgmBpQgxCRg1DEISNodQguArh1CRQjpEhlfH7IwHHjQgbALgPAEQgYAFgXgGIgCgBQgNgDgLgKQgTAdgaAWQgzAwhXApIoWD6QBFh0Bykkg");
	this.shape_6.setTransform(-0.025,4.575);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#EB1C2D").s().p("AlAFjIAlheICIlcQAYg7AIggQAHgfgFgSIFuipQBPglAOApQAOAogtCDIhSEPQgSA7gwAsQgtAqhSAmImEC2QAPgbANghgACBjcIhTAmIiFFkIBjgvQAXgKALgRQAKgPAPgsIBHjQQAPgsgDgJQgBgFgGAAQgGAAgMAFg");
	this.shape_7.setTransform(-79.8679,44.5974);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F3F2F9").s().p("Aw/IJIBkkMIlhCTQBXhbDmk9QBzifBhiNIGXi/IAbhUID6h+IgeBfIHZjbIgnBpQgwCRg2DEISNodQgtArh2CRQjpEhlgH7IwFHjQgbALgQAEQgZAFgWgGIgCgBQgNgDgKgKQgTAbgaAZQg0AuhXAqIoWD6QBFh0Bykkg");
	this.shape_8.setTransform(-0.05,4.575);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("A2jPxQBIh1CalwIpjD7IEOklQCFiXCtjkQBgh/CSjKIBHhhQAVgcAJgJIAJgPIGEi2IAahSII/khIgjBsIIoj/IiFDuIgbA7QgiBQgkBvIWtqjIkWE8QjODrlaHQIkzGmIgOAUIwpHyQgiAQggAHQgIACgIABQgWADgUgBQhBA9hqAxIuXGwgAyUKFQiBEvhDBsIKIkxQBegrA4gzQAKgKASgTIACABQAcAHAegFIAKgBQAVgFAdgNIABAAIQRnnIEymlQFdnWDSjvIziJFQA6jSA6iQIAthmInmDgIAfhjIlhCyIgbBUImRC8QhUB+h7CpQj4FQjGDYIG1i0g");
	this.shape_9.setTransform(-0.45,2.6);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#97CA3E").s().p("A1jQDQBbiUDNn6InYDCIA1g5QDDjVD3lPQB7ioBWiBIADgEIGOi7IAbhTIGNjIIggBlIHyjnIgaAuIgrBgQg0CEg2C9IUKpXIg1A9QjRDtlbHSIk1GpIgCAEIwWHpQgjAPgTAEIgLACQgeAFgagHIgXAXQg5A1hhAtIq9FJg");
	this.shape_10.setTransform(-0.8,4.65);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("A32PbQAuhKBWjCIsPFDIIipTQCEiVCrjiQBgh9CQjIQBUh2ASgUIAUgeIF3iwIAahRIMhmTIglB1IJskdIkPHhIgOAeIZsr7IozKBQj/EinMJ3QAMAgAAAgQAABMg0A0Qg1A0hMAAIgVgBIwpHzQguAUglAIIgqAGQhCA3hmAwIytIyg");
	this.shape_11.setTransform(0.025,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mtndew_Layer_1, null, null);


(lib.star3_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAAB2IiQBpIA3iqIiQhoICzAAIA2irIA3CrICzAAIiRBoIA4Cqg");
	this.shape.setTransform(23.425,22.275);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.star3_Layer_1, null, null);


(lib.star2_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAAB2IiQBpIA3iqIiQhoICzAAIA2irIA3CrICzAAIiRBoIA4Cqg");
	this.shape.setTransform(23.425,22.275);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.star2_Layer_1, null, null);


(lib.star1_Layer_1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAAB2IiQBpIA3iqIiQhoICzAAIA2irIA3CrICzAAIiQBoIA3Cqg");
	this.shape_1.setTransform(23.425,22.275);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.star1_Layer_1_1, null, null);


(lib.line_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#A9D046").s().p("Ah4IZQgGgKAFgTIACABQAAAFABADIAAgCQAHgGAHgtQAGglAAgTIAOgkQAXhpAGglIgDgDIgBAEQgFAEgDAZQgDAYgFAFQANg5ABgfIAFAEIAAAKIAEACQAFgQAGgeIAJgzIAKguIgCgQQgBgLAEgIQAJgVAIgqQAHgqABgdQAAgJAHgTQAMgaABg3QAAgJAFgKIAGgOQACgFgDgLQgCgLABgFQACgGAIgNQAHgLADgNQAHghAKhGQALhHAGggIACABIgBAEIABARIADADIABgFQAGgDADgTIAGgbQAHABADACQAEAEABAIQACAKgHAhIgLAuIgVBpIgVBrIgCgBIAAgEIgDgDIgKAwQACAIgEATIgHAcIgNA/QgIAogCAaIADgBQACgDgBAIQAEAOgKAmQgNArAAAMQAAAegHAMQgCACgGADQgEACgCAJIgNA8QgJAogBAYIgCASQgBAMgDAGQgKAXgMA0IAJAHIABAHQADAOgMASIgIAJQgGAGgCAEQgHANgDAeQgDAggFAKIgBABQgMAAgFgLg");
	this.shape.setTransform(2.1181,-10.1182,0.2013,0.2013);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A9D046").s().p("Ah4IaQgFgLAFgSIACABQgBAEABADIABgCQAHgGAHgtQAFgkABgUIANgjQAXhpAHgmIgEgDIgBAFQgFAEgDAYQgCAZgGAEQANg+ABgZIAGADIAAAKIADACQAGgQAFgeIAKgzIAJgtIgCgRQAAgLADgHQAJgVAJgqQAGgrABgdQAAgJAIgTQALgaACg3QAAgJAEgKIAHgOQABgEgCgMQgDgLACgFQACgFAIgOQAGgLADgNQAHghALhFQAKhIAHggIABABIAAAEIAAARIAEADIABgEQAGgEADgTIAFgbQAHABADADQAFADAAAJQADAJgIAiIgLAtIgUBpIgWBsIgCgCIAAgDIgCgDIgKAvQACAJgEATIgIAbIgNBAQgIAogBAZIACgBQACgDgBAJQAFANgLAmQgMAsAAAMQAAAdgIAMQgBACgGADQgFACgCAKQgDARgKArQgIAogCAXQgCAdgEAIQgKAXgLA0IAJAGIAAAHQAEAOgMASIgJAKQgGAGgCAEQgGAMgEAfQgDAggEAKIgCAAQgMAAgFgKg");
	this.shape_1.setTransform(-2.0715,10.0851,0.2013,0.2013);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.line_Layer_1, null, null);


(lib.limitededition_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9ACB4A").s().p("AjMCSQgUgJgBgXIBegwQAAAWAvAAQArAAAbgcQALgLAAgGQAAgHgMgCIgggFQgigFgBgVQAAgVAngnQAogrA2gaQA4gbAzAAQAiAAAQAIQARAJABATIhcAvQAAgNgPgDQgIgCgRAAQgTAAgSAJQgQAIgLALQgIAIAAAGQABAHALACIAgAFQAjAGABATQABAVgrAtQgsAtg6AaQg4AYgyAAQgmAAgSgIg");
	this.shape.setTransform(395.7,-0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#9ACB4A").s().p("Aj5CYIElkvIDNAAIhABDIiDAAIgxAyIBwAAIhABCIhwAAIgzA1ICDAAIg/BDg");
	this.shape_1.setTransform(368,-0.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#9ACB4A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_2.setTransform(344.425,-0.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#9ACB4A").s().p("AhMCYIA4hxIgaAAIhtBxIhLAAIEkkvIB5AAQAwAAAAAeQAAAcgnAoQg1A2hJAYIg5B/gAAOgWIApAAQAPAAASgKQARgJAMgMQAMgNAAgIQAAgKgOAAIgrAAg");
	this.shape_3.setTransform(317.9003,-0.025);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#9ACB4A").s().p("Aj5CYIEkkvIDPAAIhBBDIiDAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_4.setTransform(290.525,-0.025);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#9ACB4A").s().p("AjMCSQgUgJgBgXIBegwQAAAWAvAAQArAAAbgcQALgLAAgGQAAgHgMgCIgggFQgigFgBgVQAAgVAngnQAogrA2gaQA4gbAzAAQAiAAAQAIQARAJABATIhcAvQAAgNgPgDQgIgCgRAAQgSAAgTAJQgQAIgLALQgIAIAAAGQABAHALACIAgAFQAjAGABATQABAVgrAtQgsAtg6AaQg4AYgyAAQgmAAgSgIg");
	this.shape_5.setTransform(260.25,-0.025);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#9ACB4A").s().p("AhcCYIAyiYIiUCYIhKAAIEkkvIBBAAIgyCYICTiYIBLAAIkkEvg");
	this.shape_6.setTransform(217.3,-0.025);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#9ACB4A").s().p("Ai8CSQgLgJgBgRQgBgVAbgiQAOgRAtgwQAtgtAWgTQAmgiApgVQBDgiAzAAQAbAAAMAJQAMAIABARQAAAVgaAiQgPASgtAuQgsAugWATQgnAigoAVQhDAigzAAQgbAAgNgIgAAqhKQgNAIgOAMQgTARgkAlQglAmgNAQQgJAMgCAIQgBAGAEAEQAEAEAKAAQATAAAYgOQANgHAOgNQASgQAlgmQAkglAOgRQAJgMACgIQABgFgEgEQgFgEgJAAQgTAAgYANg");
	this.shape_7.setTransform(185.3736,-0.025);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#9ACB4A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_8.setTransform(161.525,-0.025);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#9ACB4A").s().p("AjcCYIDjjsIhJAAIBAhDIDfAAIhABDIhLAAIjjDsg");
	this.shape_9.setTransform(142.6,-0.025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#9ACB4A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_10.setTransform(116.225,-0.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#9ACB4A").s().p("AjkCYIEkkvIBwAAQA0AAABAeQABAXgaAhQgNARgwAwQgxAygRAPQglAhgtAYQg7Aeg0AAgAhaBVIAhAAQAYAAAcgRQALgHAMgLQAPgNAjglQAjgjAMgOQAJgLACgHQAFgRgYAAIghAAg");
	this.shape_11.setTransform(89.6255,-0.025);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#9ACB4A").s().p("Aj4CYIEjkvIDOAAIhABDIiDAAIgyAyIBxAAIhABCIhwAAIgzA1ICDAAIg/BDg");
	this.shape_12.setTransform(62.35,-0.025);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#9ACB4A").s().p("AjkCYIEkkvIBwAAQA0AAABAeQABAXgaAhQgMAPgxAyQgxAygRAPQglAhgtAYQg7Aeg0AAgAhaBVIAhAAQAYAAAcgRQALgHAMgLQAPgNAjglQAjgjAMgOQAJgLACgHQAFgRgYAAIghAAg");
	this.shape_13.setTransform(16.3255,-0.025);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#9ACB4A").s().p("Aj5CYIEkkvIDPAAIhABDIiFAAIgwAyIBwAAIhABCIhvAAIg0A1ICCAAIg/BDg");
	this.shape_14.setTransform(-10.95,-0.025);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#9ACB4A").s().p("AjcCYIDkjsIhKAAIBAhDIDfAAIhBBDIhKAAIjjDsg");
	this.shape_15.setTransform(-36.45,-0.025);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#9ACB4A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_16.setTransform(-62.875,-0.025);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#9ACB4A").s().p("AhPCYICMiSIhzBLIgvAAIAdhLIiMCSIhLAAIEkkvIBJAAIg9CGIDGiGIBJAAIkkEvg");
	this.shape_17.setTransform(-90.275,-0.025);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#9ACB4A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_18.setTransform(-117.675,-0.025);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#9ACB4A").s().p("Ai3CYIEkkvIBLAAIjkDsIB+AAIhABDg");
	this.shape_19.setTransform(-145.625,-0.025);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#9ACB4A").s().p("AjkCYIEkkvIBwAAQA0AAABAeQABAXgaAhQgMAQgxAxQgxAzgRAOQglAhgtAYQg7Aeg0AAgAhZBVIAgAAQAYAAAdgRQAKgHAMgLQAPgNAkglQAjgjALgOQAJgLACgHQAFgRgYAAIghAAg");
	this.shape_20.setTransform(-185.0745,-0.025);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#9ACB4A").s().p("Aj4CYIEjkvIDOAAIg/BDIiEAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_21.setTransform(-212.35,-0.025);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#9ACB4A").s().p("AjcCYIDkjsIhKAAIBBhDIDeAAIhABDIhLAAIjjDsg");
	this.shape_22.setTransform(-237.85,-0.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#9ACB4A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_23.setTransform(-264.225,-0.025);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#9ACB4A").s().p("AhcCYIAyiYIiTCYIhLAAIEkkvIBBAAIgyCYICUiYIBKAAIkkEvg");
	this.shape_24.setTransform(-289.35,-0.025);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#9ACB4A").s().p("AiKCYIBfiWIjBCWIg9AAIDSkvIBOAAIh0CfIDLifIA1AAIhqCfIDDifIBOAAIl3Evg");
	this.shape_25.setTransform(-322.775,-0.025);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#9ACB4A").s().p("Aj4CYIEjkvIDOAAIg/BDIiEAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_26.setTransform(-362.2,-0.025);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#9ACB4A").s().p("AjkCYIEkkvIBwAAQA1AAAAAeQABAXgaAhQgMAPgxAyQgwAygRAPQgmAhgtAYQg7Aeg0AAgAhZBVIAgAAQAZAAAcgRQAKgHAMgLQAPgNAkglQAjgkALgNQAKgMABgGQAFgRgYAAIghAAg");
	this.shape_27.setTransform(-395.3731,-0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.limitededition_Layer_1, null, null);


(lib.dewtxt_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A4MmwQCti7BChVQAvg8A9hqINsgBIhaBDQguAjgqAkQhAA4g7A+QghAhg9BEIqxL0IAGAAIZKxZIQDAAIwERYIAIAAIUCrmQBhg4BohAQBuhGA1gnQB2hZAlg1ILjAAQjNBUj6CAQjLBnimBhMgjqAU0IudAAITR0vIgIAAI+DUvIsKABg");
	this.shape.setTransform(224.55,0.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("A41LpQATh2EEkZIJ8qxQEDkbDFh2QDWh/DxAAIRrAAQDzgBgVCAQgTB2kEEaInrIVIzbAAIiXCkQhVBfABApQABApBaAAILJAAQBvAABOgNQBYgPCAguIm3GfI3HABIgCAAQjxAAAVh/gADmnwQgzAfhHBNIjZDtIIGgBIDbjsQBHhOAFgeQAHgig9AAIkxAAQg8AAg3Aig");
	this.shape_1.setTransform(-86.35,0.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("A4uLWQBWhOCziwIPcuvQCqidBKheQBJhaAKhDIW/AHQE/gBgSCdQgRCaldFtIqzL/QiVCnjiBJQjWBGlJAAI4dAAQBchDBghXgAoXHmIGRgBQBdAAA9gkQA6gjB0h5IIrpEQB0h6AIgjQAIgkhdAAIlMgGg");
	this.shape_2.setTransform(-322.8794,-0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.dewtxt_Layer_1, null, null);


(lib.cta_Layer_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#97C93F").s().p("ACwA2QgHgGgCgNQgCgKAAgZQAAgYACgKQACgMAHgIQAMgLAQAAQAQAAANALQAHAIACAMQABAKAAAYQAAAagBAJQgCANgHAGQgNAMgQAAQgQAAgMgMgADXArQAFgHAAgkQAAgjgFgGQgDgGgIAAQgHAAgEAGQgFAHAAAiQAAAjAFAIQAEAFAHAAQAHAAAEgFgAFhBAIAAh/IA9AAIAAASIgmAAIAAAkIAhAAIAAARIghAAIAAAmIAmAAIAAASgAE6BAIgTg0IgNAAIAAA0IgXAAIAAh/IAlAAQAUAAAJAJQAJAJAAAUQAAAZgRAHIAWA5gAEagFIAOAAQAPgBAAgTQAAgUgPAAIgOAAgAB+BAIAAhPIgUA0IgNAAIgTgzIAABOIgXAAIAAh/IAUAAIAdBDIAchDIAVAAIAAB/gAgUBAIgjhLIAABLIgXAAIAAh/IAVAAIAiBLIAAhLIAXAAIAAB/gAh0BAIgUg0IgNAAIAAA0IgXAAIAAh/IAmAAQAUAAAIAJQAJAJAAAUQAAAZgRAHIAWA5gAiVgFIAPAAQAIgBADgFQADgEAAgKIAAAAQAAgUgOAAIgPAAgAjMBAIgGgZIgiAAIgGAZIgYAAIAkh/IAWAAIAkB/gAjXAVIgMg1IgNA1IAZAAgAlUBAIAAh/IA+AAIAAASIgnAAIAAAkIAiAAIAAARIgiAAIAAAmIAnAAIAAASgAmdBAIAAh/IAXAAIAABtIAmAAIAAASg");
	this.shape.setTransform(40.425,34.55);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(29));

}).prototype = p = new cjs.MovieClip();


(lib.cta_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#93D50A").ss(1,0,1).p("AqhiaIY+AAIj7E1I4+AAg");
	this.shape.setTransform(53,34.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AucCbID7k1IY+AAIj7E1g");
	this.shape_1.setTransform(53,34.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(29));

}).prototype = p = new cjs.MovieClip();


(lib.click_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#54504D").s().p("A3bTiMAAAgnDMAu3AAAMAAAAnDg");
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-150,-125,300,250);


(lib.bgShadowLogo_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AguAyQgVgTAAgfQAAgeAVgTQATgSAbAAQAdAAATASQAVATgBAeQAAAfgUATQgTASgdAAQgbAAgTgSgAghglQgOAPAAAWQAAAXAOAPQAOAPATAAIAAAAQAVAAANgPQAPgPAAgXQAAgWgOgPQgOgOgVAAQgTAAgOAOgAANAlIgQgfIgHAAIAAAfIgQAAIAAhIIAbAAQAPgBAHAFQAIAFAAAMQAAASgSAAIATAhgAgKgGIANAAQALAAAAgJQAAgJgOAAIgKAAg");
	this.shape.setTransform(760.3756,116.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AghUnIADgDInnljMg+OAAFQkhAAh5iWQiwBYjiAkQipAbjdABMggagALIgDjLIFjkFQBSg8BbhSQBRhJCqioIADgCIPfuzQB+h1BDhLQArgxAMgYIAhjWIaiAIQCPABBgAYQC0AtBTB9QCRhdCVguQCfgwCxgBIRrAAQDWAAB8BUIAyhXMAvLgACIAFgEIJmAAIABAEIAGAAIABgEMBHzAAAQCfAACcArQCsAxCHBqQCQBxBQCvQBSC1gTDtQgVDzhnDGQhoDKipCMQilCLjUBKQjRBIjrAAIpVAAIAADvIkOAAIAAGkgEB1tATXQgfgdAAguQAAgsAcgcQAegeAsAAQAsAAAdAeQAdAdAAArQAAAsgdAdQgeAdgrAAQgqAAgdgbgEB2EARaQgVATAAAfQAAAfAVATQATASAdAAQAcAAATgSQAVgTAAgfQAAgfgVgTQgTgSgcAAQgdAAgTASgEB2zATBQgUAAgOgPQgOgPAAgXQAAgXAOgPQAOgOAVAAQAUAAAOAOQAPAPgBAXQAAAXgOAPQgOAPgUAAgEB3TASxIgSggQARgBAAgSQAAgMgIgGQgHgEgPAAIgbAAIAABJIAPAAIABgfIAHAAIARAfIASAAgEB2pASGIAAgSIALAAQANAAAAAIQAAAKgLAAg");
	this.shape_1.setTransform(0.0114,-0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.bgShadowLogo_Layer_1, null, null);


(lib.backStripTop_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.bf(img.bgTop1, null, new cjs.Matrix2D(1,0,0,1,-150,-50.5)).s().p("AP0H6IgCgGIgigVIgGgHIgjgOIgGAAIAQgJIgKgUIhaAzIBaiNIiWA9IBQhkIkiAAIAMDOIqVAAIAAjOIrQAAIAADOIoGAAIFIjEIoDAAIAAsvMAu3AAAIAAPzg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.backStripTop_Layer_1, null, null);


(lib.b3_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.bottle3();
	this.instance.parent = this;
	this.instance.setTransform(-28,-86.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.b3_Layer_1, null, null);


(lib.b2_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.bottle1();
	this.instance.parent = this;
	this.instance.setTransform(-37,-114);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.b2_Layer_1, null, null);


(lib.b1_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.bottle2();
	this.instance.parent = this;
	this.instance.setTransform(-28,-86.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.b1_Layer_1, null, null);


(lib.___Camera___ = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.visible = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// cameraBoundary
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,0,0,0)").ss(2,1,1,3,true).p("EAq+AfQMhV7AAAMAAAg+fMBV7AAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(2));

}).prototype = p = new cjs.MovieClip();


(lib.whiteBottles = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.whiteBottles_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.whiteBottles, new cjs.Rectangle(-85,-122.5,170,245), null);


(lib.t1f = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.t1f_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1f, new cjs.Rectangle(-35,-3.2,70.1,6.5), null);


(lib.t1e = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.t1e_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(-0.2,-0.1,1,1,0,0,0,-0.2,-0.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1e, new cjs.Rectangle(-26.1,-10,51.900000000000006,19.9), null);


(lib.t1d = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.t1d_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(-0.3,-0.1,1,1,0,0,0,-0.3,-0.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1d, new cjs.Rectangle(-13,-6.4,25.6,12.600000000000001), null);


(lib.t1c = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.t1c_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(-0.2,-0.1,1,1,0,0,0,-0.2,-0.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1c, new cjs.Rectangle(-13.7,-9.5,27.1,18.9), null);


(lib.t1b = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.t1b_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(-0.2,-0.1,1,1,0,0,0,-0.2,-0.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1b, new cjs.Rectangle(-12.8,-6.1,25.3,12), null);


(lib.t1a = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.t1a_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(-0.3,-0.1,1,1,0,0,0,-0.3,-0.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.t1a, new cjs.Rectangle(-29.7,-6.4,59,12.600000000000001), null);


(lib.states = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.states_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.states, new cjs.Rectangle(-170.1,-27.7,340.29999999999995,55.5), null);


(lib.star1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.star1_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.star1, new cjs.Rectangle(-27.7,-27.9,55.5,55.8), null);


(lib.st8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.st8_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.st8, new cjs.Rectangle(-23.8,-19.7,47.7,39.5), null);


(lib.st7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.st7_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.st7, new cjs.Rectangle(-18.5,-18.5,37,37), null);


(lib.st6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.st6_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.st6, new cjs.Rectangle(-57.1,-42.3,114.2,84.69999999999999), null);


(lib.st5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.st5_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.st5, new cjs.Rectangle(-14.5,-33.5,29,67), null);


(lib.st4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.st4_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.st4, new cjs.Rectangle(-22,-36.8,44,73.69999999999999), null);


(lib.st3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.st3_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.st3, new cjs.Rectangle(-36,-35.6,72,71.2), null);


(lib.st2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.st2_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.st2, new cjs.Rectangle(-25.3,-15.2,50.7,30.4), null);


(lib.st1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.st1_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.st1, new cjs.Rectangle(-25.7,-15.3,51.5,30.700000000000003), null);


(lib.Scene_1_click_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// click_btn
	this.click_btn = new lib.click_btn();
	this.click_btn.name = "click_btn";
	this.click_btn.parent = this;
	this.click_btn.setTransform(150,125);
	new cjs.ButtonHelper(this.click_btn, 0, 1, 2, false, new lib.click_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.click_btn).wait(791));

}).prototype = p = new cjs.MovieClip();


(lib.rs4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.rs4_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.rs4, new cjs.Rectangle(-19.7,-11.4,39.5,22.9), null);


(lib.rs3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.rs3_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.rs3, new cjs.Rectangle(-24.2,-16.7,48.5,33.5), null);


(lib.rs2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.rs2_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.rs2, new cjs.Rectangle(-82,-14.5,164.1,29), null);


(lib.rs1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.rs1_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(14.5,60.6,1,1,0,0,0,14.5,60.6);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.rs1, new cjs.Rectangle(-120.9,13.1,270.9,95.2), null);


(lib.rightStrip_star1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// star1
	this.instance = new lib.star1();
	this.instance.parent = this;
	this.instance.setTransform(248,-100.95);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:122.25,y:-18.35},21,cjs.Ease.quintOut).wait(752).to({_off:true},1).wait(4729));

}).prototype = p = new cjs.MovieClip();


(lib.rightStrip_rs4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// rs4
	this.instance = new lib.rs4();
	this.instance.parent = this;
	this.instance.setTransform(209.2,193.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:130.2,y:113.5},21,cjs.Ease.quintOut).wait(752).to({_off:true},1).wait(4729));

}).prototype = p = new cjs.MovieClip();


(lib.rightStrip_rs3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// rs3
	this.instance = new lib.rs3();
	this.instance.parent = this;
	this.instance.setTransform(195.75,194.25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).to({x:125.75,y:108.25},21,cjs.Ease.quintOut).wait(749).to({_off:true},1).wait(4729));

}).prototype = p = new cjs.MovieClip();


(lib.rightStrip_rs2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// rs2
	this.instance = new lib.rs2();
	this.instance.parent = this;
	this.instance.setTransform(317,73);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({x:67.95,y:77},21,cjs.Ease.quintOut).wait(748).to({_off:true},1).wait(4729));

}).prototype = p = new cjs.MovieClip();


(lib.rightStrip_rs1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// rs1
	this.instance = new lib.rs1();
	this.instance.parent = this;
	this.instance.setTransform(259,-20.75);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10).to({_off:false},0).to({x:0,y:-16.75},21,cjs.Ease.quintOut).wait(742).to({_off:true},1).wait(4729));

}).prototype = p = new cjs.MovieClip();


(lib.rightStrip = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_5502 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(5502).call(this.frame_5502).wait(1));

	// rs4_obj_
	this.rs4 = new lib.rightStrip_rs4();
	this.rs4.name = "rs4";
	this.rs4.parent = this;
	this.rs4.setTransform(209.2,193.5,1,1,0,0,0,209.2,193.5);
	this.rs4.depth = 0;
	this.rs4.isAttachedToCamera = 0
	this.rs4.isAttachedToMask = 0
	this.rs4.layerDepth = 0
	this.rs4.layerIndex = 0
	this.rs4.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.rs4).wait(5503));

	// rs3_obj_
	this.rs3 = new lib.rightStrip_rs3();
	this.rs3.name = "rs3";
	this.rs3.parent = this;
	this.rs3.depth = 0;
	this.rs3.isAttachedToCamera = 0
	this.rs3.isAttachedToMask = 0
	this.rs3.layerDepth = 0
	this.rs3.layerIndex = 1
	this.rs3.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.rs3).wait(5503));

	// rs1_obj_
	this.rs1 = new lib.rightStrip_rs1();
	this.rs1.name = "rs1";
	this.rs1.parent = this;
	this.rs1.depth = 0;
	this.rs1.isAttachedToCamera = 0
	this.rs1.isAttachedToMask = 0
	this.rs1.layerDepth = 0
	this.rs1.layerIndex = 2
	this.rs1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.rs1).wait(5503));

	// rs2_obj_
	this.rs2 = new lib.rightStrip_rs2();
	this.rs2.name = "rs2";
	this.rs2.parent = this;
	this.rs2.depth = 0;
	this.rs2.isAttachedToCamera = 0
	this.rs2.isAttachedToMask = 0
	this.rs2.layerDepth = 0
	this.rs2.layerIndex = 3
	this.rs2.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.rs2).wait(5503));

	// star1_obj_
	this.star1 = new lib.rightStrip_star1();
	this.star1.name = "star1";
	this.star1.parent = this;
	this.star1.setTransform(248,-101,1,1,0,0,0,248,-101);
	this.star1.depth = 0;
	this.star1.isAttachedToCamera = 0
	this.star1.isAttachedToMask = 0
	this.star1.layerDepth = 0
	this.star1.layerIndex = 4
	this.star1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.star1).wait(5503));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-120.9,-128.8,529.9,339.8);


(lib.redTip_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.redTip_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(-0.5,0,1,1,0,0,0,-0.5,0);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.redTip_1, new cjs.Rectangle(-20,-13,39,24), null);


(lib.p7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.p7_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(36.2,39,1,1,0,0,0,36.2,39);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.p7, new cjs.Rectangle(-0.8,9.5,74,59), null);


(lib.p6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.p6_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(37,68.1,1,1,0,0,0,37,68.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.p6, new cjs.Rectangle(-5.5,21,85,94.2), null);


(lib.p5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.p5_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(38.8,42.1,1,1,0,0,0,38.8,42.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.p5, new cjs.Rectangle(2,0,73.5,84.4), null);


(lib.p4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.p4_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(38,116.5,1,1,0,0,0,38,116.5);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.p4, new cjs.Rectangle(0.1,0,75.80000000000001,233.1), null);


(lib.p3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.p3_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(32.8,19.1,1,1,0,0,0,32.8,19.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.p3, new cjs.Rectangle(0,0,65.5,38.3), null);


(lib.p2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.p2_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(37,70.7,1,1,0,0,0,37,70.7);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.p2, new cjs.Rectangle(-5,-11.8,84,165), null);


(lib.p1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.p1_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(33.5,22.5,1,1,0,0,0,33.5,22.5);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.p1, new cjs.Rectangle(0,0,67,45.1), null);


(lib.overlay1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Layer_1_obj_
	this.Layer_1 = new lib.overlay1_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(36.8,47.4,1,1,0,0,0,36.8,47.4);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-42.2,0,158,66.7);


(lib.nited = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.nited_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.nited, new cjs.Rectangle(-313.8,-72.4,627.6,144.9), null);


(lib.mtndew = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.mtndew_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.mtndew, new cjs.Rectangle(-217.8,-150.1,435.70000000000005,300.29999999999995), null);


(lib.middleBG_p7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// p7
	this.instance = new lib.p7();
	this.instance.parent = this;
	this.instance.setTransform(-235.1,216.55,1,1,0,0,0,32.1,31);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({x:107.9,y:3.55},22,cjs.Ease.quintOut).wait(762).to({_off:true},1).wait(2803));

}).prototype = p = new cjs.MovieClip();


(lib.middleBG_p6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// p6
	this.instance = new lib.p6();
	this.instance.parent = this;
	this.instance.setTransform(-230.2,159.85,1,1,0,0,0,27.3,45);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).to({x:112.8,y:-53.15},22,cjs.Ease.quintOut).wait(764).to({_off:true},1).wait(2801));

}).prototype = p = new cjs.MovieClip();


(lib.middleBG_p5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// p5
	this.instance = new lib.p5();
	this.instance.parent = this;
	this.instance.setTransform(-240.7,125,1,1,0,0,0,37.7,33);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:102.3,y:-88},22,cjs.Ease.quintOut).wait(766).to({_off:true},1).wait(2801));

}).prototype = p = new cjs.MovieClip();


(lib.middleBG_p4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// p4
	this.instance = new lib.p4();
	this.instance.parent = this;
	this.instance.setTransform(-326.45,183.3,1,1,0,0,0,38,91.3);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(6).to({_off:false},0).to({x:16.55,y:-29.7},22,cjs.Ease.quintOut).wait(760).to({_off:true},1).wait(2805));

}).prototype = p = new cjs.MovieClip();


(lib.middleBG_p3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// p3
	this.instance = new lib.p3();
	this.instance.parent = this;
	this.instance.setTransform(-347.45,111.1,1,1,0,0,0,32.8,19.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({x:-4.45,y:-101.9},22,cjs.Ease.quintOut).wait(757).to({_off:true},1).wait(2808));

}).prototype = p = new cjs.MovieClip();


(lib.middleBG_p2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// p2
	this.instance = new lib.p2();
	this.instance.parent = this;
	this.instance.setTransform(-464.7,216.4,1,1,0,0,0,38.3,58.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(13).to({_off:false},0).to({x:-121.7,y:3.4},22,cjs.Ease.quintOut).wait(753).to({_off:true},1).wait(2812));

}).prototype = p = new cjs.MovieClip();


(lib.middleBG_p1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// p1
	this.instance = new lib.p1();
	this.instance.parent = this;
	this.instance.setTransform(-475.3,108.6,1,1,0,0,0,27.7,16.6);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({_off:false},0).to({x:-132.3,y:-104.4},22,cjs.Ease.quintOut).wait(755).to({_off:true},1).wait(2810));

}).prototype = p = new cjs.MovieClip();


(lib.middleBG = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_3600 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(3600).call(this.frame_3600).wait(1));

	// p2_obj_
	this.p2 = new lib.middleBG_p2();
	this.p2.name = "p2";
	this.p2.parent = this;
	this.p2.depth = 0;
	this.p2.isAttachedToCamera = 0
	this.p2.isAttachedToMask = 0
	this.p2.layerDepth = 0
	this.p2.layerIndex = 0
	this.p2.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.p2).wait(3601));

	// p1_obj_
	this.p1 = new lib.middleBG_p1();
	this.p1.name = "p1";
	this.p1.parent = this;
	this.p1.depth = 0;
	this.p1.isAttachedToCamera = 0
	this.p1.isAttachedToMask = 0
	this.p1.layerDepth = 0
	this.p1.layerIndex = 1
	this.p1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.p1).wait(789).to({_off:true},2810).wait(2));

	// p3_obj_
	this.p3 = new lib.middleBG_p3();
	this.p3.name = "p3";
	this.p3.parent = this;
	this.p3.depth = 0;
	this.p3.isAttachedToCamera = 0
	this.p3.isAttachedToMask = 0
	this.p3.layerDepth = 0
	this.p3.layerIndex = 2
	this.p3.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.p3).wait(789).to({_off:true},2808).wait(4));

	// p4_obj_
	this.p4 = new lib.middleBG_p4();
	this.p4.name = "p4";
	this.p4.parent = this;
	this.p4.depth = 0;
	this.p4.isAttachedToCamera = 0
	this.p4.isAttachedToMask = 0
	this.p4.layerDepth = 0
	this.p4.layerIndex = 3
	this.p4.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.p4).wait(789).to({_off:true},2805).wait(7));

	// p7_obj_
	this.p7 = new lib.middleBG_p7();
	this.p7.name = "p7";
	this.p7.parent = this;
	this.p7.depth = 0;
	this.p7.isAttachedToCamera = 0
	this.p7.isAttachedToMask = 0
	this.p7.layerDepth = 0
	this.p7.layerIndex = 4
	this.p7.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.p7).wait(789).to({_off:true},2803).wait(9));

	// p6_obj_
	this.p6 = new lib.middleBG_p6();
	this.p6.name = "p6";
	this.p6.parent = this;
	this.p6.depth = 0;
	this.p6.isAttachedToCamera = 0
	this.p6.isAttachedToMask = 0
	this.p6.layerDepth = 0
	this.p6.layerIndex = 5
	this.p6.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.p6).wait(789).to({_off:true},2801).wait(11));

	// p5_obj_
	this.p5 = new lib.middleBG_p5();
	this.p5.name = "p5";
	this.p5.parent = this;
	this.p5.setTransform(-239.7,134.2,1,1,0,0,0,-239.7,134.2);
	this.p5.depth = 0;
	this.p5.isAttachedToCamera = 0
	this.p5.isAttachedToMask = 0
	this.p5.layerDepth = 0
	this.p5.layerIndex = 6
	this.p5.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.p5).wait(789).to({_off:true},2801).wait(11));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-508,-121,673,446.1);


(lib.logo1_states = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// states
	this.instance = new lib.states();
	this.instance.parent = this;
	this.instance.setTransform(922.8,55.15);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10).to({_off:false},0).to({x:312.8},23,cjs.Ease.quintOut).wait(724).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.logo1_nited = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// nited
	this.instance = new lib.nited();
	this.instance.parent = this;
	this.instance.setTransform(1124.9,-65.7);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({x:374.9},23,cjs.Ease.quintOut).wait(730).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.logo1_Layer_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_3
	this.instance = new lib.mtndew();
	this.instance.parent = this;
	this.instance.setTransform(1215.8,-196.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({_off:false},0).to({x:579.5,y:92.85},4,cjs.Ease.get(1)).to({x:630.35,y:62.2},4).to({x:622.35,y:68.2},3).wait(717).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.star3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.star3_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(23.4,22.3,1,1,0,0,0,23.4,22.3);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.star3, new cjs.Rectangle(0,0,46.9,44.6), null);


(lib.star2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.star2_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(23.4,22.3,1,1,0,0,0,23.4,22.3);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.star2, new cjs.Rectangle(0,0,46.9,44.6), null);


(lib.star1_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1_1 = new lib.star1_Layer_1_1();
	this.Layer_1_1.name = "Layer_1_1";
	this.Layer_1_1.parent = this;
	this.Layer_1_1.setTransform(23.4,22.3,1,1,0,0,0,23.4,22.3);
	this.Layer_1_1.depth = 0;
	this.Layer_1_1.isAttachedToCamera = 0
	this.Layer_1_1.isAttachedToMask = 0
	this.Layer_1_1.layerDepth = 0
	this.Layer_1_1.layerIndex = 0
	this.Layer_1_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.star1_1, new cjs.Rectangle(0,0,46.9,44.6), null);


(lib.line = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.line_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.line, new cjs.Rectangle(-4.5,-21.1,9.1,42.2), null);


(lib.limitededition = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.limitededition_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.limitededition, new cjs.Rectangle(-418.3,-15.4,836.6,30.8), null);


(lib.dewtxt = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.dewtxt_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.dewtxt, new cjs.Rectangle(-500,-88,1000,176), null);


(lib.cta_Layer_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_2
	this.overlay1 = new lib.overlay1();
	this.overlay1.name = "overlay1";
	this.overlay1.parent = this;
	this.overlay1.setTransform(10.9,-3.75,1.1621,0.8051,0,0,0,0.4,-0.1);
	this.overlay1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.overlay1).wait(1).to({_off:false},0).to({_off:true},22).wait(6));

}).prototype = p = new cjs.MovieClip();


(lib.cta = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{on:1});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_1 = function() {
		this.overlay1 = this.Layer_2.overlay1;
		this.overlay1.compositeOperation="add";
	}
	this.frame_23 = function() {
		this.overlay1 = undefined;
	}
	this.frame_28 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(22).call(this.frame_23).wait(5).call(this.frame_28).wait(1));

	// Layer_3_obj_
	this.Layer_3 = new lib.cta_Layer_3();
	this.Layer_3.name = "Layer_3";
	this.Layer_3.parent = this;
	this.Layer_3.setTransform(40.4,34.6,1,1,0,0,0,40.4,34.6);
	this.Layer_3.depth = 0;
	this.Layer_3.isAttachedToCamera = 0
	this.Layer_3.isAttachedToMask = 0
	this.Layer_3.layerDepth = 0
	this.Layer_3.layerIndex = 0
	this.Layer_3.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_3).wait(29));

	// Layer_2_obj_
	this.Layer_2 = new lib.cta_Layer_2();
	this.Layer_2.name = "Layer_2";
	this.Layer_2.parent = this;
	this.Layer_2.depth = 0;
	this.Layer_2.isAttachedToCamera = 0
	this.Layer_2.isAttachedToMask = 0
	this.Layer_2.layerDepth = 0
	this.Layer_2.layerIndex = 1
	this.Layer_2.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_2).wait(29));

	// Layer_1_obj_
	this.Layer_1 = new lib.cta_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(53,34.5,1,1,0,0,0,53,34.5);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 2
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(29));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40.5,18,187,33);


(lib.bottles_bottlesWhite_png = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bottlesWhite_png
	this.instance = new lib.whiteBottles();
	this.instance.parent = this;
	this.instance.setTransform(2,0.5);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10).to({_off:false},0).to({alpha:0.0508},1).to({_off:true},1).wait(1).to({_off:false,alpha:0.1602},0).to({alpha:0.2109},1).to({_off:true},1).wait(1).to({_off:false,alpha:0.3203},0).to({_off:true},1).wait(1).to({_off:false,alpha:0.4219},0).to({_off:true},1).wait(1).to({_off:false,alpha:0.5313},0).to({alpha:0.5781},1).to({_off:true},1).wait(1).to({_off:false,alpha:0.6797},0).to({alpha:0.7383},1).to({_off:true},1).wait(1).to({_off:false,alpha:0.8398},0).to({alpha:0.8906},1).to({alpha:0.9492},1).to({alpha:1},1).wait(723).to({_off:true},1).wait(5655));

}).prototype = p = new cjs.MovieClip();


(lib.bgShadowLogo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.bgShadowLogo_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.bgShadowLogo, new cjs.Rectangle(-777.8,-131.9,1555.6999999999998,263.8), null);


(lib.backStripTop = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.backStripTop_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.backStripTop, new cjs.Rectangle(-150,-50.5,300,101.1), null);


(lib.b3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.b3_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.b3, new cjs.Rectangle(-28,-86.5,56,173), null);


(lib.b2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.b2_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.b2, new cjs.Rectangle(-37,-114,74,228), null);


(lib.b1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.b1_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.b1, new cjs.Rectangle(-28,-86.5,56,173), null);


(lib.topBg_st8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// st8
	this.instance = new lib.st8();
	this.instance.parent = this;
	this.instance.setTransform(445.95,-240);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(16).to({_off:false},0).to({x:79.45,y:-8.9},27,cjs.Ease.quintOut).wait(738).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg_st7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// st7
	this.instance = new lib.st7();
	this.instance.parent = this;
	this.instance.setTransform(442.5,-257.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({_off:false},0).to({x:76,y:-26},27,cjs.Ease.quintOut).wait(740).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg_st6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// st6
	this.instance = new lib.st6();
	this.instance.parent = this;
	this.instance.setTransform(292.8,-148.45);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(12).to({_off:false},0).to({x:-73.7,y:82.65},27,cjs.Ease.quintOut).wait(742).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg_st5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// st5
	this.instance = new lib.st5();
	this.instance.parent = this;
	this.instance.setTransform(344.55,-214.45);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10).to({_off:false},0).to({x:-21.95,y:16.65},27,cjs.Ease.quintOut).wait(744).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg_st4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// st4
	this.instance = new lib.st4();
	this.instance.parent = this;
	this.instance.setTransform(309,-193.6);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(8).to({_off:false},0).to({x:-57.5,y:37.5},27,cjs.Ease.quintOut).wait(746).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg_st3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// st3
	this.instance = new lib.st3();
	this.instance.parent = this;
	this.instance.setTransform(323,-240);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(6).to({_off:false},0).to({x:-43.5,y:-8.9},27,cjs.Ease.quintOut).wait(748).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg_st2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// st2
	this.instance = new lib.st2();
	this.instance.parent = this;
	this.instance.setTransform(312.35,-260.4);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).to({x:-54.15,y:-29.3},27,cjs.Ease.quintOut).wait(751).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg_st1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// st1
	this.instance = new lib.st1();
	this.instance.parent = this;
	this.instance.setTransform(242.25,-259.25);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-124.25,y:-28.15},27,cjs.Ease.quintOut).wait(754).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg_backStripTop = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// backStripTop
	this.instance = new lib.backStripTop();
	this.instance.parent = this;
	this.instance.setTransform(0,-74.45);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(16).to({_off:false},0).wait(765).to({_off:true},1).wait(9075));

}).prototype = p = new cjs.MovieClip();


(lib.topBg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9888 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9888).call(this.frame_9888).wait(1));

	// Layer_1 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_16 = new cjs.Graphics().p("EgqXAaqQgTglijgEQilgEingqQiogrCWjaQCXjaMRqdQMRqdbOskQbOsnEhBpQEfBogRAyQgIAjhUBaQhpBxibCCQijCKhkA7QqQF/6aP0Qo1FQn9EmQqYF9l2DrQhiA9gnAAQgQAAgGgLg");
	var mask_graphics_17 = new cjs.Graphics().p("EgkLAaqQgTgkijgEQikgFiogqQiogrCXjaQCWjZMRqeQMRqcbOsmQbPslEhBnQEfBpgSAyQgIAkhTBaQhqBwibCDQihCJhmA7QqQF/6aP0Qo0FRn+ElQqYF8l2DrQhiA+gnAAQgQAAgGgLg");
	var mask_graphics_18 = new cjs.Graphics().p("Eg93ApcQgTglijgEQilgEingqQiogrCWjaQCXjaMRqdQMRqebPskQE4iQEMh0QBUhLBihRQMOqebQslQbOsmEhBoQEfBogRAyQgJAkhTBaQhoBwicCCQiiCKhlA8QqQF/6cP0Qo0FRn8EkQqZF8l2DsQiMBYgTglQgBgGgGgEIvyJdQo1FQn9EmQqYF8l2DrQhjA+gmAAQgQAAgGgLg");
	var mask_graphics_19 = new cjs.Graphics().p("EgtcAfQQgTglijgEQikgFiogqQiogrCXjaQCWjZMRqeQMRqdbOslIBCgeQHzkNJskfQbQsmEfBoQEgBpgQAyQgKAkhUBZQhoBxiaCCQijCKhkA7QqSF/6bPzQo0FRn8EmQqZF8l2DrQiMBYgTglQgLgWg7gKQpdFblfDcQhiA/gnAAQgQAAgGgLg");
	var mask_graphics_20 = new cjs.Graphics().p("EgwMAi+QgTglijgEQikgEiogqQiogrCXjaQBHhmDRjJQgChCBKhsQCWjZMRqeQMRqcbOsmIBCgeQHzkOJskeQbQsnEfBpQEgBpgQAxQgKAkhUBZQhoByiaCBQijCKhkA7QlYDJpyF0IgtAzQhqBxibCCQihCKhmA7QqQF/6aPzQo0FRn+EmQqYF8l2DrQhiA+gnAAQgQAAgGgLg");
	var mask_graphics_21 = new cjs.Graphics().p("EhElAs6QgTglijgEQilgDingrQiogqCWjaQBIhnDRjJQgDhBBKhtQCXjZMRqeQMRqdbPslIBCgeQHzkNJrkfQJBkKGgimQKbmQO4m5QbOslEgBoQEfBogQAyQgIAkhUBaQhpBwibCCQijCKhkA7QqQGA6cP0Qo0FRn9ElQqZF7l1DrQiLBZgUglQgMgYhCgJQqcGKxrKmQo1FRn9ElQqYF8l2DrQhjA+gmAAQgQAAgGgLg");
	var mask_graphics_22 = new cjs.Graphics().p("EhElAs6QgTglijgEQilgDingrQiogqCWjaQBIhnDRjJQgDhBBKhtQCXjZMRqeQMRqdbPslIBCgeQHzkNJrkfQJBkKGgimQKbmQO4m5QbOslEgBoQEfBogQAyQgIAkhUBaQhpBwibCCQijCKhkA7QpiFk3bOCIgdAXQijCKhkA7QqQGA6bPzQo0FQn9EnQqZF8l2DrQiLBXgUglQgQggiBgHQjPB5jGByQqYF8l2DrQhjA+gmAAQgQAAgGgLg");
	var mask_graphics_23 = new cjs.Graphics().p("EhElAs6QgTglijgEQilgDingrQiogqCWjaQBIhnDRjJQgDhBBKhtQCXjZMRqeQMRqdbPslIBCgeQHzkNJrkfQJBkKGgimQKbmQO4m5QbOslEgBoQEfBogQAyQgIAkhUBaQhpBwibCCQijCKhkA7QpiFk3bOCIgdAXQijCKhkA7QkzCzoTE9QhDA+hQBDQijCJhkA7QqQF/6aP1Qo1FQn9EmQqYF8l2DrQiNBYgSglQgTglilgEQgxgBgxgFIg7AkQhjA+gmAAQgQAAgGgLg");
	var mask_graphics_24 = new cjs.Graphics().p("EhElAs6QgTglijgEQilgDingrQiogqCWjaQBIhnDRjJQgDhBBKhtQCXjZMRqeQMRqdbPslIBCgeQHzkNJrkfQJBkKGgimQKbmQO4m5QbOslEgBoQEfBogQAyQgIAkhUBaQhpBwibCCQijCKhkA7QjpCJlrDXQAGAKgFAHQgIAlhTBYQhoByidCCQihCJhmA7QqQGA6bPzQo0FRn8EmQqZF8l2DrQiMBXgTglQgFgLgVgIIiOBVQo1FQn9EmQqYF8l2DrQiNBYgSglQgTglilgEQgxgBgxgFIg7AkQhjA+gmAAQgQAAgGgLg");
	var mask_graphics_25 = new cjs.Graphics().p("EhIWAzlQgTglikgEQikgEingqQipgrCYjaQBwiiHRmeQgngHgngKQiogrCXjaQBHhmDSjJQgEhBBLhtQCWjZMSqdQMQqebPskIBCgfQHzkNJrkfQJAkKGhinQKamPO5m5QbOslEgBoQEgBogRAyQgIAkhUBZQhpBxibCCQijCKhkA7QjpCIlrDYQAFAJgDAJQgIAjhUBaQhpBxibCCQijCJhkA8QqQF/6bP0QjtCNjjCFQAHALgDAJQgIAkhUBZQhpBxibCCQiiCKhkA7QqQF/6bP1Qo1FQn9EmQqYF8l2DrQhjA+gmAAQgRAAgFgLg");
	var mask_graphics_26 = new cjs.Graphics().p("EhIWAzlQgTglikgEQikgEingqQipgrCYjaQBwiiHRmeQgngHgngKQiogrCXjaQBHhmDSjJQgEhBBLhtQCWjZMSqdQMQqebPskIBCgfQHzkNJrkfQJAkKGhinQKamPO5m5QbOslEgBoQEgBogRAyQgIAkhUBZQhpBxibCCQijCKhkA7QjpCIlrDYQAFAJgDAJQgIAjhUBaQhfBmiKB1QgNAlhMBSQhpBxibCCQijCKhkA7QqRF/6bPzIluDaQg5A0hCA3QiiCKhkA7QqQF/6bP1Qo1FQn9EmQqYF8l2DrQhjA+gmAAQgRAAgFgLg");
	var mask_graphics_27 = new cjs.Graphics().p("EhOJAzlQgTglijgEQikgEingqQipgrCXjaQBwiiHSmdQgogIgmgKQipgqCXjaQBHhmDSjKQgDhBBKhtQCXjZMQqdQMRqebQskIBCgeQHykOJtkfQI/kKGhimQKbmQO3m5QbPslEfBoQDIBIA2AvQFwhyB3ArQEgBpgRAyQgIAkhTBaQhqBwibCCQijCKhkA7QqQF/6bP1Qo0FRn+ElQqYF8l2DqQiNBZgTglQgKgXg7gJIkpCwQg5A0hBA3QijCKhkA7QqQGA6cP0Qo0FQn+EnQqYF8l2DrQhiA9gnAAQgQAAgGgLg");
	var mask_graphics_28 = new cjs.Graphics().p("EhOJAzlQgTglijgEQikgEiogqQiogrCYjaQBwiiHRmeQgngHgngKQiogrCXjaQBGhmDTjJQgEhBBLhtQCWjZMRqdQMRqebPskIBCgfQHzkNJskfQI/kKGhinQKamPO4m5QbPslEgBoQDHBIA1AuQFxhxB4AsQEfBogRAyQgIAkhUBZQhpBxibCCQiiCKhlA7Qp+F15PPGIgcAgQhqBwibCCQiiCKhlA7QqQGA6aPzQo1FRn9ElQqYF8l2DsQiMBXgTglQgSgjiYgFIh9BLQo1FQn9EmQqZF8l1DrQhjA+gnAAQgQAAgGgLg");
	var mask_graphics_29 = new cjs.Graphics().p("EhDZAz9QgTglilgEQijgFiogqIgVgGQiGBTgSgkQgTglijgEQikgEingrQipgqCXjaQBwiiHSmeQgogIgmgJQipgrCXjaQBHhmDSjJQgDhCBKhsQCXjZMQqeQMRqdbQslIBCgeQHykOJtkeQI/kKGhinQKbmQO3m4QbPsmEfBoQDIBJA2AuQFwhxB3ArQEgBpgRAxQgIAkhTBaQhqBxibCBQijCKhkA8Qp+F05PPHIgcAfQhqBxibCCQijCKhkA7QmrD5tkIFQAlAagGATQgIAkhUBaQhpBwibCCQijCLhkA7QqPF/6bP0Qo1FRn9ElQqYF8l2DsQhkA+gmAAQgQAAgFgLg");
	var mask_graphics_30 = new cjs.Graphics().p("EhDZAz9QgTglilgEQijgFiogqIgVgGQiGBTgSgkQgTglijgEQikgEingrQipgqCXjaQBwiiHSmeQgogIgmgJQipgrCXjaQBHhmDSjJQgDhCBKhsQCXjZMQqeQMRqdbQslIBCgeQHykOJtkeQI/kKGhinQKbmQO3m4QbPsmEfBoQDIBJA2AuQFwhxB3ArQEgBpgRAxQgIAkhTBaQhqBxibCBQijCKhkA8Qp+F05PPHIgcAfQgsAvgzAwQAmAcgGAUQgJAjhTBaQhqBwiaCCQijCLhkA7QmuD6toIIQhIBEhYBJQijCLhkA7QqPF/6bP0Qo1FRn9ElQqYF8l2DsQhkA+gmAAQgQAAgFgLg");
	var mask_graphics_31 = new cjs.Graphics().p("EhJoAz8QgTglijgEQikgEiogqIgUgGQiGBTgTgkQgTglijgEQikgEiogrQiogqCXjaQCWjaMSqdQA4gwA+gyIApgsQh5gKh6gfQipgrCYjaQCWjaMRqdQMRqdbPslIBBgeQHzkNJtkfQI/kKGginQKbmQO4m4QbPsmEgBoQDHBJA1AuQFxhxB3ArQCcA5BDAoQG5iRCFAwQEfBpgRAxQgIAkhTBaQhqBwibCDQiiCJhkA8QqRF/6bP0Qo1FRn9ElQqYF9l2DqQiMBYgTglQgPgdhigJIlGDCQhIBFhYBJQijCKhjA7QqQGA6cP0Qo0FRn9ElQqZF9l2DrQhiA9gnAAQgQAAgGgLg");
	var mask_graphics_32 = new cjs.Graphics().p("EhJoAz8QgTglijgEQikgEiogqIgUgGQiGBTgTgkQgTglijgEQikgEiogrQiogqCXjaQCWjaMSqdQA4gwA+gyIApgsQh5gKh6gfQipgrCYjaQCWjaMRqdQMRqdbPslIBBgeQHzkNJtkfQI/kKGginQKbmQO4m4QbPsmEgBoQDHBJA1AuQFxhxB3ArQCcA5BDAoQG5iRCFAwQEfBpgRAxQgIAkhTBaQhqBwibCDQiiCJhkA8QqRF/6bP0QofFEnrEbIg3AwQijCJhkA8QqQF+6bP0Qo0FRn9ElQqZF9l1DrQiNBYgTglQgKgUgygKQkMCdj/CTQqZF9l2DrQhiA9gnAAQgQAAgGgLg");
	var mask_graphics_33 = new cjs.Graphics().p("EhCKA0uQgUglijgFQikgEiogpQg5gPgTgiQgfgDgnAAQijgFiogqIgVgGQiGBTgSglQgTglijgDQikgEingrQipgqCXjaQCXjaMQqdQA6gxA+gxQARgVAWgXQh4gLh6geQipgsCXjZQCXjaMRqdQMQqdbQslIBCgeQHykOJtkeQI/kKGhinQKbmQO3m4QbPsmEfBoQDIBIA2AvQFwhyB3AsQCcA4BCApQG6iRCFAwQEgBogSAyQgIAkhUBaQhpBwibCCQihCKhmA8QqQF/6bP0QofFEnqEcIg4AuQijCKhkA8QkPCenEELQApAbgHAUQgIAkhUBaQhpBwibCCQijCKhkA8QqPF/6cP0Qo0FRn9EmQqZF8l2DrQhjA+gmAAQgQAAgFgLg");
	var mask_graphics_781 = new cjs.Graphics().p("EhCKA0uQgTglijgFQilgEiogpQg4gPgUgiIhFgDQijgFipgqIgUgGQiHBTgRglQgUglijgDQikgEingrQipgqCXjaQCXjaMRqdQA5gxA+gwIAngtQh4gLh6geQiogrCWjaQCXjaMRqdQMQqdbQslIBCgeQHykOJtkeQI/kKGhinQKbmQO4m4QbOsmEfBoQDIBIA2AvQFwhxB3ArQCdA4BBApQG7iRCFAwQEfBogSAyQgIAkhTBaQhqBwibCCQihCKhmA8QqQF/6bP0QofFEnqEcIg4AuQijCLhkA7QkPCenEELQApAcgHATQgIAkhUBaQhpBxibCBQijCKhkA8QqPF/6bP0Qo1FRn9EmQqYF8l2DrQhkA+gmAAQgQAAgFgLg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(16).to({graphics:mask_graphics_16,x:-331.4645,y:-8.6846}).wait(1).to({graphics:mask_graphics_17,x:-249.8702,y:-44.0435}).wait(1).to({graphics:mask_graphics_18,x:-91.6096,y:-126.65}).wait(1).to({graphics:mask_graphics_19,x:-119.7629,y:-83.1126}).wait(1).to({graphics:mask_graphics_20,x:-135.0343,y:-58.6453}).wait(1).to({graphics:mask_graphics_21,x:15.0771,y:-126.4533}).wait(1).to({graphics:mask_graphics_22,x:26.171,y:-122.9917}).wait(1).to({graphics:mask_graphics_23,x:43.1544,y:-121.5756}).wait(1).to({graphics:mask_graphics_24,x:43.1544,y:-121.5756}).wait(1).to({graphics:mask_graphics_25,x:18.9927,y:-78.8891}).wait(1).to({graphics:mask_graphics_26,x:18.9927,y:-78.8891}).wait(1).to({graphics:mask_graphics_27,x:56.0974,y:-78.8921}).wait(1).to({graphics:mask_graphics_28,x:56.0154,y:-78.8891}).wait(1).to({graphics:mask_graphics_29,x:56.0974,y:-76.5354}).wait(1).to({graphics:mask_graphics_30,x:56.0974,y:-76.5354}).wait(1).to({graphics:mask_graphics_31,x:95.8428,y:-76.553}).wait(1).to({graphics:mask_graphics_32,x:95.8428,y:-76.553}).wait(1).to({graphics:mask_graphics_33,x:95.8926,y:-71.6184}).wait(748).to({graphics:mask_graphics_781,x:95.8848,y:-71.6096}).wait(1).to({graphics:null,x:0,y:0}).wait(9107));

	// backStripTop_obj_
	this.backStripTop = new lib.topBg_backStripTop();
	this.backStripTop.name = "backStripTop";
	this.backStripTop.parent = this;
	this.backStripTop.depth = 0;
	this.backStripTop.isAttachedToCamera = 0
	this.backStripTop.isAttachedToMask = 0
	this.backStripTop.layerDepth = 0
	this.backStripTop.layerIndex = 0
	this.backStripTop.maskLayerName = 0

	var maskedShapeInstanceList = [this.backStripTop];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.backStripTop).wait(782).to({_off:true},9075).wait(32));

	// st8_obj_
	this.st8 = new lib.topBg_st8();
	this.st8.name = "st8";
	this.st8.parent = this;
	this.st8.depth = 0;
	this.st8.isAttachedToCamera = 0
	this.st8.isAttachedToMask = 0
	this.st8.layerDepth = 0
	this.st8.layerIndex = 1
	this.st8.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.st8).wait(782).to({_off:true},9075).wait(32));

	// st7_obj_
	this.st7 = new lib.topBg_st7();
	this.st7.name = "st7";
	this.st7.parent = this;
	this.st7.depth = 0;
	this.st7.isAttachedToCamera = 0
	this.st7.isAttachedToMask = 0
	this.st7.layerDepth = 0
	this.st7.layerIndex = 2
	this.st7.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.st7).wait(782).to({_off:true},9075).wait(32));

	// st6_obj_
	this.st6 = new lib.topBg_st6();
	this.st6.name = "st6";
	this.st6.parent = this;
	this.st6.depth = 0;
	this.st6.isAttachedToCamera = 0
	this.st6.isAttachedToMask = 0
	this.st6.layerDepth = 0
	this.st6.layerIndex = 3
	this.st6.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.st6).wait(782).to({_off:true},9075).wait(32));

	// st5_obj_
	this.st5 = new lib.topBg_st5();
	this.st5.name = "st5";
	this.st5.parent = this;
	this.st5.depth = 0;
	this.st5.isAttachedToCamera = 0
	this.st5.isAttachedToMask = 0
	this.st5.layerDepth = 0
	this.st5.layerIndex = 4
	this.st5.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.st5).wait(782).to({_off:true},9075).wait(32));

	// st4_obj_
	this.st4 = new lib.topBg_st4();
	this.st4.name = "st4";
	this.st4.parent = this;
	this.st4.depth = 0;
	this.st4.isAttachedToCamera = 0
	this.st4.isAttachedToMask = 0
	this.st4.layerDepth = 0
	this.st4.layerIndex = 5
	this.st4.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.st4).wait(782).to({_off:true},9075).wait(32));

	// st3_obj_
	this.st3 = new lib.topBg_st3();
	this.st3.name = "st3";
	this.st3.parent = this;
	this.st3.depth = 0;
	this.st3.isAttachedToCamera = 0
	this.st3.isAttachedToMask = 0
	this.st3.layerDepth = 0
	this.st3.layerIndex = 6
	this.st3.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.st3).wait(782).to({_off:true},9075).wait(32));

	// st2_obj_
	this.st2 = new lib.topBg_st2();
	this.st2.name = "st2";
	this.st2.parent = this;
	this.st2.depth = 0;
	this.st2.isAttachedToCamera = 0
	this.st2.isAttachedToMask = 0
	this.st2.layerDepth = 0
	this.st2.layerIndex = 7
	this.st2.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.st2).wait(782).to({_off:true},9075).wait(32));

	// st1_obj_
	this.st1 = new lib.topBg_st1();
	this.st1.name = "st1";
	this.st1.parent = this;
	this.st1.setTransform(242.3,-259.3,1,1,0,0,0,242.3,-259.3);
	this.st1.depth = 0;
	this.st1.isAttachedToCamera = 0
	this.st1.isAttachedToMask = 0
	this.st1.layerDepth = 0
	this.st1.layerIndex = 8
	this.st1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.st1).wait(782).to({_off:true},9075).wait(32));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-150,-275.6,619.8,400.6);


(lib.tCont_t1f = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// t1f
	this.instance = new lib.t1f();
	this.instance.parent = this;
	this.instance.setTransform(244.15,22.45);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10).to({_off:false},0).to({x:25.45,y:22.5},19,cjs.Ease.quintOut).wait(715).to({_off:true},1).wait(5679));

}).prototype = p = new cjs.MovieClip();


(lib.tCont_t1e = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// t1e
	this.instance = new lib.t1e();
	this.instance.parent = this;
	this.instance.setTransform(256,0,1,1,0,0,0,-0.1,0);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(8).to({_off:false},0).to({x:37.3,y:0.05},19,cjs.Ease.quintOut).wait(717).to({_off:true},1).wait(5679));

}).prototype = p = new cjs.MovieClip();


(lib.tCont_t1d = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// t1d
	this.instance = new lib.t1d();
	this.instance.parent = this;
	this.instance.setTransform(261.1,-18,1,1,0,0,0,-0.1,-0.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(6).to({_off:false},0).to({x:42.4,y:-17.95},19,cjs.Ease.quintOut).wait(719).to({_off:true},1).wait(5679));

}).prototype = p = new cjs.MovieClip();


(lib.tCont_t1c = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// t1c
	this.instance = new lib.t1c();
	this.instance.parent = this;
	this.instance.setTransform(197.95,0.25,1,1,0,0,0,-0.1,-0.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({x:-20.75,y:0.3},19,cjs.Ease.quintOut).wait(721).to({_off:true},1).wait(5679));

}).prototype = p = new cjs.MovieClip();


(lib.tCont_t1b = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// t1b
	this.instance = new lib.t1b();
	this.instance.parent = this;
	this.instance.setTransform(167.9,-2.3);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).to({x:-50.8,y:-2.25},19,cjs.Ease.quintOut).wait(723).to({_off:true},1).wait(5679));

}).prototype = p = new cjs.MovieClip();


(lib.tCont_t1a = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// t1a
	this.instance = new lib.t1a();
	this.instance.parent = this;
	this.instance.setTransform(187.1,-17.95,1,1,0,0,0,-0.1,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-31.6,y:-17.9},19,cjs.Ease.quintOut).wait(725).to({_off:true},1).wait(5679));

}).prototype = p = new cjs.MovieClip();


(lib.tCont_line = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// line
	this.instance = new lib.line();
	this.instance.parent = this;
	this.instance.setTransform(19,-47,0.2637,0.2175);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({_off:false},0).to({scaleX:1,scaleY:1,x:5.2,y:-4.55,alpha:1},13,cjs.Ease.quintOut).wait(717).to({_off:true},1).wait(5679));

}).prototype = p = new cjs.MovieClip();


(lib.tCont = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_6423 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(6423).call(this.frame_6423).wait(1));

	// line_obj_
	this.line = new lib.tCont_line();
	this.line.name = "line";
	this.line.parent = this;
	this.line.depth = 0;
	this.line.isAttachedToCamera = 0
	this.line.isAttachedToMask = 0
	this.line.layerDepth = 0
	this.line.layerIndex = 0
	this.line.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.line).wait(6424));

	// t1f_obj_
	this.t1f = new lib.tCont_t1f();
	this.t1f.name = "t1f";
	this.t1f.parent = this;
	this.t1f.depth = 0;
	this.t1f.isAttachedToCamera = 0
	this.t1f.isAttachedToMask = 0
	this.t1f.layerDepth = 0
	this.t1f.layerIndex = 1
	this.t1f.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.t1f).wait(6424));

	// t1e_obj_
	this.t1e = new lib.tCont_t1e();
	this.t1e.name = "t1e";
	this.t1e.parent = this;
	this.t1e.depth = 0;
	this.t1e.isAttachedToCamera = 0
	this.t1e.isAttachedToMask = 0
	this.t1e.layerDepth = 0
	this.t1e.layerIndex = 2
	this.t1e.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.t1e).wait(6424));

	// t1d_obj_
	this.t1d = new lib.tCont_t1d();
	this.t1d.name = "t1d";
	this.t1d.parent = this;
	this.t1d.depth = 0;
	this.t1d.isAttachedToCamera = 0
	this.t1d.isAttachedToMask = 0
	this.t1d.layerDepth = 0
	this.t1d.layerIndex = 3
	this.t1d.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.t1d).wait(6424));

	// t1c_obj_
	this.t1c = new lib.tCont_t1c();
	this.t1c.name = "t1c";
	this.t1c.parent = this;
	this.t1c.depth = 0;
	this.t1c.isAttachedToCamera = 0
	this.t1c.isAttachedToMask = 0
	this.t1c.layerDepth = 0
	this.t1c.layerIndex = 4
	this.t1c.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.t1c).wait(6424));

	// t1b_obj_
	this.t1b = new lib.tCont_t1b();
	this.t1b.name = "t1b";
	this.t1b.parent = this;
	this.t1b.depth = 0;
	this.t1b.isAttachedToCamera = 0
	this.t1b.isAttachedToMask = 0
	this.t1b.layerDepth = 0
	this.t1b.layerIndex = 5
	this.t1b.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.t1b).wait(6424));

	// t1a_obj_
	this.t1a = new lib.tCont_t1a();
	this.t1a.name = "t1a";
	this.t1a.parent = this;
	this.t1a.setTransform(187,-18,1,1,0,0,0,187,-18);
	this.t1a.depth = 0;
	this.t1a.isAttachedToCamera = 0
	this.t1a.isAttachedToMask = 0
	this.t1a.layerDepth = 0
	this.t1a.layerIndex = 6
	this.t1a.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.t1a).wait(6424));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.6,-51.6,345.5,77.4);


(lib.Scene_1_topBg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// topBg
	this.instance = new lib.topBg("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(150,125);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).wait(782));

}).prototype = p = new cjs.MovieClip();


(lib.Scene_1_t1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// t1
	this.instance = new lib.tCont("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(228,174);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(46).to({_off:false},0).wait(745));

}).prototype = p = new cjs.MovieClip();


(lib.Scene_1_rightStrip = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// rightStrip
	this.instance = new lib.rightStrip("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(150,125);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(17).to({_off:false},0).wait(774));

}).prototype = p = new cjs.MovieClip();


(lib.Scene_1_redTip = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// redTip
	this.instance = new lib.redTip_1();
	this.instance.parent = this;
	this.instance.setTransform(132,158,0.05,0.05,0,0,0,1,1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(70).to({_off:false},0).to({regX:0,regY:0,scaleX:1.1,scaleY:1.1,x:131.95,y:157.95},8,cjs.Ease.get(1)).to({scaleX:1,scaleY:1,x:132,y:158},6).wait(707));

}).prototype = p = new cjs.MovieClip();


(lib.Scene_1_middleBG = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// middleBG
	this.instance = new lib.middleBG("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(159,120.95);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(789));

}).prototype = p = new cjs.MovieClip();


(lib.Scene_1_cta = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// cta
	this.cta = new lib.cta();
	this.cta.name = "cta";
	this.cta.parent = this;
	this.cta.setTransform(199,190);
	this.cta.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.cta).wait(67).to({x:379,visible:true},0).to({x:195},8,cjs.Ease.get(1)).to({x:199},5).wait(711));

}).prototype = p = new cjs.MovieClip();


(lib.logo1_star3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// star3
	this.instance = new lib.star3();
	this.instance.parent = this;
	this.instance.setTransform(-277.6,92,1,1,0,0,0,23.4,22.3);
	this.instance.alpha = 0.8008;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({_off:false},0).to({rotation:360,x:102.4,y:52},23,cjs.Ease.cubicInOut).wait(729).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.logo1_star2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// star2
	this.instance = new lib.star2();
	this.instance.parent = this;
	this.instance.setTransform(-341.3,92,1,1,0,0,0,23.4,22.3);
	this.instance.alpha = 0.8008;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(8).to({_off:false},0).to({rotation:360,x:38.7,y:52},23,cjs.Ease.cubicInOut).wait(726).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.logo1_star1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// star1
	this.instance = new lib.star1_1();
	this.instance.parent = this;
	this.instance.setTransform(-405,92,1,1,0,0,0,23.4,22.3);
	this.instance.alpha = 0.8008;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({_off:false},0).to({rotation:360,x:-25,y:52},23,cjs.Ease.cubicInOut).wait(723).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.logo1_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.bgShadowLogo();
	this.instance.parent = this;
	this.instance.setTransform(-62.35,-33.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(757).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.logo1_dewtxt = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// dewtxt
	this.instance = new lib.dewtxt();
	this.instance.parent = this;
	this.instance.setTransform(-1349.15,-50.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-289.15},23,cjs.Ease.quintOut).wait(734).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.limitedfull_Layer_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.instance = new lib.limitededition();
	this.instance.parent = this;

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#29292A").ss(10,1,1).p("AiVCaQglAAgSgIQgUgJgBgXIBegwQABAWAuAAQAsAAAagcQALgLAAgGQAAgHgMgCIgggFQgjgFAAgVQAAgVAmgnQApgrA2gaQA5gbAzAAQAhAAAQAIQARAJABATIhcAvQAAgNgPgDQgIgCgRAAQgTAAgTAJQgQAIgKALQgIAIAAAGQABAHAMACIAfAFQAjAGAAATQACAVgrAtQgsAtg6AaQg5AYgyAAg");
	this.shape.setTransform(395.7,-0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#29292A").s().p("AjMCSQgUgJgBgXIBegwQAAAWAvAAQArAAAbgcQALgLAAgGQAAgHgMgCIgggFQgigFgBgVQAAgVAngnQAogrA2gaQA4gbAzAAQAiAAAQAIQARAJABATIhcAvQAAgNgPgDQgIgCgRAAQgTAAgSAJQgQAIgLALQgIAIAAAGQABAHALACIAgAFQAjAGABATQABAVgrAtQgsAtg6AaQg4AYgyAAQgmAAgSgIg");
	this.shape_1.setTransform(395.7,-0.025);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#29292A").ss(10,1,1).p("Aj4CYIEkkvIDOAAIhABDIiEAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_2.setTransform(368,-0.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#29292A").s().p("Aj5CYIElkvIDNAAIhABDIiDAAIgxAyIBwAAIhABCIhwAAIgzA1ICDAAIg/BDg");
	this.shape_3.setTransform(368,-0.025);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#29292A").ss(10,1,1).p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_4.setTransform(344.425,-0.025);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#29292A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_5.setTransform(344.425,-0.025);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#29292A").ss(10,1,1).p("ABzhUIgrAAIg7A+IAqAAQAPAAASgKQARgJAMgMQAMgNAAgIQAAgKgOAAgAhMCYIA3hxIgZAAIhtBxIhLAAIEkkvIB5AAQAwAAgBAeQAAAcgmAoQg1A2hJAYIg5B/g");
	this.shape_6.setTransform(317.9003,-0.025);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#29292A").s().p("AhMCYIA4hxIgaAAIhtBxIhLAAIEkkvIB5AAQAwAAAAAeQAAAcgnAoQg1A2hJAYIg5B/gAAOgWIApAAQAPAAASgKQARgJAMgMQAMgNAAgIQAAgKgOAAIgrAAg");
	this.shape_7.setTransform(317.9003,-0.025);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#29292A").ss(10,1,1).p("Aj5CYIEkkvIDPAAIhBBDIiDAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_8.setTransform(290.525,-0.025);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#29292A").s().p("Aj5CYIEkkvIDPAAIhBBDIiDAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_9.setTransform(290.525,-0.025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#29292A").ss(10,1,1).p("AiUCaQgmAAgSgIQgUgJgBgXIBegwQABAWAuAAQAsAAAagcQALgLAAgGQAAgHgMgCIgggFQgjgFAAgVQAAgVAngnQAogrA2gaQA5gbAzAAQAhAAAQAIQASAJAAATIhcAvQAAgNgPgDQgIgCgRAAQgSAAgTAJQgQAIgLALQgIAIAAAGQABAHAMACIAfAFQAjAGABATQABAVgrAtQgrAtg7AaQg4AYgyAAg");
	this.shape_10.setTransform(260.25,-0.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#29292A").s().p("AjMCSQgUgJgBgXIBegwQAAAWAvAAQArAAAbgcQALgLAAgGQAAgHgMgCIgggFQgigFgBgVQAAgVAngnQAogrA2gaQA4gbAzAAQAiAAAQAIQARAJABATIhcAvQAAgNgPgDQgIgCgRAAQgSAAgTAJQgQAIgLALQgIAIAAAGQABAHALACIAgAFQAjAGABATQABAVgrAtQgsAtg6AaQg4AYgyAAQgmAAgSgIg");
	this.shape_11.setTransform(260.25,-0.025);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#29292A").ss(10,1,1).p("AhcCYIAyiYIiUCYIhKAAIEkkvIBBAAIgyCYICTiYIBLAAIkkEvg");
	this.shape_12.setTransform(217.3,-0.025);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#29292A").s().p("AhcCYIAyiYIiUCYIhKAAIEkkvIBBAAIgyCYICTiYIBLAAIkkEvg");
	this.shape_13.setTransform(217.3,-0.025);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#29292A").ss(10,1,1).p("AgeB4QhDAigzAAQgbAAgNgIQgLgJgBgRQgBgVAbgiQAOgRAtgwQAtgtAWgTQAmgiApgVQBDgiAzAAQAbAAAMAJQAMAIABARQAAAVgaAiQgPASgtAuQgsAugWATQgnAigoAVgABmhKQABgFgEgEQgFgEgJAAQgTAAgYANQgNAIgOAMQgTARgkAlQglAmgNAQQgJAMgCAIQgBAGAEAEQAEAEAKAAQATAAAYgOQANgHAOgNQASgQAlgmQAkglAOgRQAJgMACgIg");
	this.shape_14.setTransform(185.3736,-0.025);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#29292A").s().p("Ai8CSQgLgJgBgRQgBgVAbgiQAOgRAtgwQAtgtAWgTQAmgiApgVQBDgiAzAAQAbAAAMAJQAMAIABARQAAAVgaAiQgPASgtAuQgsAugWATQgnAigoAVQhDAigzAAQgbAAgNgIgAAqhKQgNAIgOAMQgTARgkAlQglAmgNAQQgJAMgCAIQgBAGAEAEQAEAEAKAAQATAAAYgOQANgHAOgNQASgQAlgmQAkglAOgRQAJgMACgIQABgFgEgEQgFgEgJAAQgTAAgYANg");
	this.shape_15.setTransform(185.3736,-0.025);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f().s("#29292A").ss(10,1,1).p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_16.setTransform(161.525,-0.025);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#29292A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_17.setTransform(161.525,-0.025);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("#29292A").ss(10,1,1).p("ABShUIjjDsIhLAAIDkjsIhKAAIBAhDIDfAAIhABDg");
	this.shape_18.setTransform(142.6,-0.025);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#29292A").s().p("AjcCYIDjjsIhJAAIBAhDIDfAAIhABDIhLAAIjjDsg");
	this.shape_19.setTransform(142.6,-0.025);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f().s("#29292A").ss(10,1,1).p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_20.setTransform(116.225,-0.025);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#29292A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_21.setTransform(116.225,-0.025);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("#29292A").ss(10,1,1).p("AgFB6Qg7Aeg0AAIhwAAIEkkvIBwAAQA0AAABAeQABAXgaAhQgNARgwAwQgxAygRAPQglAhgtAYgAB+hDQAFgRgYAAIghAAIikCpIAhAAQAYAAAcgRQALgHAMgLQAPgNAjglQAjgjAMgOQAJgLACgHg");
	this.shape_22.setTransform(89.6255,-0.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#29292A").s().p("AjkCYIEkkvIBwAAQA0AAABAeQABAXgaAhQgNARgwAwQgxAygRAPQglAhgtAYQg7Aeg0AAgAhaBVIAhAAQAYAAAcgRQALgHAMgLQAPgNAjglQAjgjAMgOQAJgLACgHQAFgRgYAAIghAAg");
	this.shape_23.setTransform(89.6255,-0.025);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f().s("#29292A").ss(10,1,1).p("Aj4CYIEkkvIDOAAIhABDIiEAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_24.setTransform(62.35,-0.025);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#29292A").s().p("Aj4CYIEjkvIDOAAIhABDIiDAAIgyAyIBxAAIhABCIhwAAIgzA1ICDAAIg/BDg");
	this.shape_25.setTransform(62.35,-0.025);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#29292A").ss(10,1,1).p("AB+hDQAFgRgYAAIghAAIikCpIAhAAQAYAAAcgRQALgHAMgLQAPgNAjglQAjgjAMgOQAJgLACgHgAgFB6Qg7Aeg0AAIhwAAIEkkvIBwAAQA0AAABAeQABAXgaAhQgMAPgxAyQgxAygRAPQglAhgtAYg");
	this.shape_26.setTransform(16.3255,-0.025);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#29292A").s().p("AjkCYIEkkvIBwAAQA0AAABAeQABAXgaAhQgMAPgxAyQgxAygRAPQglAhgtAYQg7Aeg0AAgAhaBVIAhAAQAYAAAcgRQALgHAMgLQAPgNAjglQAjgjAMgOQAJgLACgHQAFgRgYAAIghAAg");
	this.shape_27.setTransform(16.3255,-0.025);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#29292A").ss(10,1,1).p("Aj5CYIEkkvIDOAAIhABDIiEAAIgxAyIBxAAIhABCIhwAAIgzA1ICCAAIg/BDg");
	this.shape_28.setTransform(-10.95,-0.025);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#29292A").s().p("Aj5CYIEkkvIDPAAIhABDIiFAAIgwAyIBwAAIhABCIhvAAIg0A1ICCAAIg/BDg");
	this.shape_29.setTransform(-10.95,-0.025);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#29292A").ss(10,1,1).p("ABShUIjkDsIhKAAIDkjsIhKAAIBAhDIDfAAIhBBDg");
	this.shape_30.setTransform(-36.45,-0.025);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#29292A").s().p("AjcCYIDkjsIhKAAIBAhDIDfAAIhBBDIhKAAIjjDsg");
	this.shape_31.setTransform(-36.45,-0.025);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f().s("#29292A").ss(10,1,1).p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_32.setTransform(-62.875,-0.025);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#29292A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_33.setTransform(-62.875,-0.025);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#29292A").ss(10,1,1).p("AhPCYICMiSIhzBLIgvAAIAdhLIiMCSIhLAAIEkkvIBJAAIg9CGIDGiGIBJAAIkkEvg");
	this.shape_34.setTransform(-90.275,-0.025);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#29292A").s().p("AhPCYICMiSIhzBLIgvAAIAdhLIiMCSIhLAAIEkkvIBJAAIg9CGIDGiGIBJAAIkkEvg");
	this.shape_35.setTransform(-90.275,-0.025);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f().s("#29292A").ss(10,1,1).p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_36.setTransform(-117.675,-0.025);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#29292A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_37.setTransform(-117.675,-0.025);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f().s("#29292A").ss(10,1,1).p("Ai3CYIEkkvIBLAAIjkDsIB+AAIhABDg");
	this.shape_38.setTransform(-145.625,-0.025);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#29292A").s().p("Ai3CYIEkkvIBLAAIjkDsIB+AAIhABDg");
	this.shape_39.setTransform(-145.625,-0.025);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f().s("#29292A").ss(10,1,1).p("AB+hDQAFgRgYAAIghAAIijCpIAgAAQAYAAAdgRQAKgHAMgLQAPgNAkglQAjgjALgOQAJgLACgHgAgFB6Qg7Aeg0AAIhwAAIEkkvIBwAAQA0AAABAeQABAXgaAhQgMAQgxAxQgxAzgRAOQglAhgtAYg");
	this.shape_40.setTransform(-185.0745,-0.025);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#29292A").s().p("AjkCYIEkkvIBwAAQA0AAABAeQABAXgaAhQgMAQgxAxQgxAzgRAOQglAhgtAYQg7Aeg0AAgAhZBVIAgAAQAYAAAdgRQAKgHAMgLQAPgNAkglQAjgjALgOQAJgLACgHQAFgRgYAAIghAAg");
	this.shape_41.setTransform(-185.0745,-0.025);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f().s("#29292A").ss(10,1,1).p("Aj4CYIEkkvIDOAAIhABDIiEAAIgxAyIBxAAIhBBCIhvAAIgzA1ICCAAIg/BDg");
	this.shape_42.setTransform(-212.35,-0.025);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#29292A").s().p("Aj4CYIEjkvIDOAAIg/BDIiEAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_43.setTransform(-212.35,-0.025);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f().s("#29292A").ss(10,1,1).p("ABShUIjjDsIhLAAIDkjsIhKAAIBAhDIDfAAIhABDg");
	this.shape_44.setTransform(-237.85,-0.025);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#29292A").s().p("AjcCYIDkjsIhKAAIBBhDIDeAAIhABDIhLAAIjjDsg");
	this.shape_45.setTransform(-237.85,-0.025);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f().s("#29292A").ss(10,1,1).p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_46.setTransform(-264.225,-0.025);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#29292A").s().p("Ai3CYIEkkvIBLAAIkkEvg");
	this.shape_47.setTransform(-264.225,-0.025);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f().s("#29292A").ss(10,1,1).p("AhcCYIAyiYIiTCYIhLAAIEkkvIBBAAIgyCYICUiYIBKAAIkkEvg");
	this.shape_48.setTransform(-289.35,-0.025);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#29292A").s().p("AhcCYIAyiYIiTCYIhLAAIEkkvIBBAAIgyCYICUiYIBKAAIkkEvg");
	this.shape_49.setTransform(-289.35,-0.025);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f().s("#29292A").ss(10,1,1).p("AhNCYIg9AAIBfiWIjBCWIg9AAIDSkvIBOAAIh0CfIDLifIA1AAIhqCfIDDifIBOAAg");
	this.shape_50.setTransform(-322.775,-0.025);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#29292A").s().p("AiKCYIBfiWIjBCWIg9AAIDSkvIBOAAIh0CfIDLifIA1AAIhqCfIDDifIBOAAIl3Evg");
	this.shape_51.setTransform(-322.775,-0.025);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f().s("#29292A").ss(10,1,1).p("Aj4CYIEkkvIDOAAIhABDIiEAAIgxAyIBxAAIhBBCIhvAAIgzA1ICCAAIg/BDg");
	this.shape_52.setTransform(-362.2,-0.025);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#29292A").s().p("Aj4CYIEjkvIDOAAIg/BDIiEAAIgxAyIBwAAIhABCIhvAAIg0A1ICDAAIg/BDg");
	this.shape_53.setTransform(-362.2,-0.025);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f().s("#29292A").ss(10,1,1).p("AgFB6Qg7Aeg0AAIhwAAIEkkvIBwAAQA1AAAAAeQABAXgaAhQgMAPgxAyQgwAygRAPQgmAhgtAYgAB+hDQAFgRgYAAIghAAIijCpIAgAAQAZAAAcgRQAKgHAMgLQAPgNAkglQAjgkALgNQAKgMABgGg");
	this.shape_54.setTransform(-395.3731,-0.025);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#29292A").s().p("AjkCYIEkkvIBwAAQA1AAAAAeQABAXgaAhQgMAPgxAyQgwAygRAPQgmAhgtAYQg7Aeg0AAgAhZBVIAgAAQAZAAAcgRQAKgHAMgLQAPgNAkglQAjgkALgNQAKgMABgGQAFgRgYAAIghAAg");
	this.shape_55.setTransform(-395.3731,-0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.limitedfull_Layer_1, null, null);


(lib.limitedfull = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1_obj_
	this.Layer_1 = new lib.limitedfull_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 0
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(1));

}).prototype = getMCSymbolPrototype(lib.limitedfull, new cjs.Rectangle(-423.3,-20.4,846.6,40.8), null);


(lib.bottles_bottle3_png = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bottle3_png
	this.instance = new lib.b3();
	this.instance.parent = this;
	this.instance.setTransform(122,82.55,1,1,74.7381);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).to({rotation:-7.4611,x:50,y:-9.5},9,cjs.Ease.get(1)).to({rotation:0,x:54},5).wait(736).to({_off:true},1).wait(5655));

}).prototype = p = new cjs.MovieClip();


(lib.bottles_bottle2_png = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bottle2_png
	this.instance = new lib.b1();
	this.instance.parent = this;
	this.instance.setTransform(-131,50.55,1,1,-80.7211);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({rotation:11.2398,x:-46,y:-9.5},9,cjs.Ease.get(1)).to({rotation:0,x:-51},5).wait(737).to({_off:true},1).wait(5655));

}).prototype = p = new cjs.MovieClip();


(lib.bottles_bottle1_png = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bottle1_png
	this.instance = new lib.b2();
	this.instance.parent = this;
	this.instance.setTransform(2,186);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:-14},9,cjs.Ease.get(1)).to({y:-4},5).wait(738).to({_off:true},1).wait(5655));

}).prototype = p = new cjs.MovieClip();


(lib.bottles = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_6407 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(6407).call(this.frame_6407).wait(1));

	// bottle1_png_obj_
	this.bottle1_png = new lib.bottles_bottle1_png();
	this.bottle1_png.name = "bottle1_png";
	this.bottle1_png.parent = this;
	this.bottle1_png.setTransform(2,186,1,1,0,0,0,2,186);
	this.bottle1_png.depth = 0;
	this.bottle1_png.isAttachedToCamera = 0
	this.bottle1_png.isAttachedToMask = 0
	this.bottle1_png.layerDepth = 0
	this.bottle1_png.layerIndex = 0
	this.bottle1_png.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.bottle1_png).wait(6408));

	// bottle3_png_obj_
	this.bottle3_png = new lib.bottles_bottle3_png();
	this.bottle3_png.name = "bottle3_png";
	this.bottle3_png.parent = this;
	this.bottle3_png.depth = 0;
	this.bottle3_png.isAttachedToCamera = 0
	this.bottle3_png.isAttachedToMask = 0
	this.bottle3_png.layerDepth = 0
	this.bottle3_png.layerIndex = 1
	this.bottle3_png.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.bottle3_png).wait(6408));

	// bottle2_png_obj_
	this.bottle2_png = new lib.bottles_bottle2_png();
	this.bottle2_png.name = "bottle2_png";
	this.bottle2_png.parent = this;
	this.bottle2_png.depth = 0;
	this.bottle2_png.isAttachedToCamera = 0
	this.bottle2_png.isAttachedToMask = 0
	this.bottle2_png.layerDepth = 0
	this.bottle2_png.layerIndex = 2
	this.bottle2_png.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.bottle2_png).wait(6408));

	// bottlesWhite_png_obj_
	this.bottlesWhite_png = new lib.bottles_bottlesWhite_png();
	this.bottlesWhite_png.name = "bottlesWhite_png";
	this.bottlesWhite_png.parent = this;
	this.bottlesWhite_png.depth = 0;
	this.bottlesWhite_png.isAttachedToCamera = 0
	this.bottlesWhite_png.isAttachedToMask = 0
	this.bottlesWhite_png.layerDepth = 0
	this.bottlesWhite_png.layerIndex = 3
	this.bottlesWhite_png.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.bottlesWhite_png).wait(6408));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-220.8,-128,433.6,428);


(lib.Scene_1_bottles = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bottles
	this.instance = new lib.bottles("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(70,218);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(38).to({_off:false},0).wait(753));

}).prototype = p = new cjs.MovieClip();


(lib.logo1_limitededition = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// limitededition
	this.instance = new lib.limitedfull();
	this.instance.parent = this;
	this.instance.setTransform(-348.55,-197.4,0.05,0.05);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(23).to({_off:false},0).to({scaleX:1,scaleY:1,y:-197.35},10,cjs.Ease.backOut).wait(724).to({_off:true},1).wait(9452));

}).prototype = p = new cjs.MovieClip();


(lib.logo1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_10209 = function() {
		this.___loopingOver___ = true;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(10209).call(this.frame_10209).wait(1));

	// Layer_3_obj_
	this.Layer_3 = new lib.logo1_Layer_3();
	this.Layer_3.name = "Layer_3";
	this.Layer_3.parent = this;
	this.Layer_3.depth = 0;
	this.Layer_3.isAttachedToCamera = 0
	this.Layer_3.isAttachedToMask = 0
	this.Layer_3.layerDepth = 0
	this.Layer_3.layerIndex = 0
	this.Layer_3.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_3).wait(10210));

	// limitededition_obj_
	this.limitededition = new lib.logo1_limitededition();
	this.limitededition.name = "limitededition";
	this.limitededition.parent = this;
	this.limitededition.depth = 0;
	this.limitededition.isAttachedToCamera = 0
	this.limitededition.isAttachedToMask = 0
	this.limitededition.layerDepth = 0
	this.limitededition.layerIndex = 1
	this.limitededition.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.limitededition).wait(10210));

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AghUnIADgDInnljMg+OAAFQkhAAh5iWIAAAAQiwBYjiAkIAAAAQipAbjdABIAAAAMggagALIgDjLIFjkFQBSg8BbhSIAAAAQBRhJCqioIAAAAIADgCIPfuzQB+h1BDhLIAAAAQArgxAMgYIAAAAIAhjWIaiAIQCPABBgAYIAAAAQC0AtBTB9IAAAAQCRhdCVguIAAAAQCfgwCxgBIAAAAIRrAAQDWAAB8BUIAAAAIAyhXMAvLgACIAFgEIJmAAIABAEIAGAAIABgEMBHzAAAQCfAACcArIAAAAQCsAxCHBqIAAAAQCQBxBQCvIAAAAQBSC1gTDtIAAAAQgVDzhnDGIAAAAQhoDKipCMIAAAAQilCLjUBKIAAAAQjRBIjrAAIAAAAIpVAAIAADvIkOAAIAAGkgEB1tATXQgfgdAAguIAAAAQAAgsAcgcIAAAAQAegeAsAAIAAAAQAsAAAdAeIAAAAQAdAdAAArIAAAAQAAAsgdAdIAAAAQgeAdgrAAIAAAAQgqAAgdgbgEB2DASMQAAAXAOAPIAAAAQAOAPAUAAIAAAAIABAAQAUAAAOgPIAAAAQAOgPAAgXIAAAAIAAgBIAAAAIAAABIAAAAQAAAXgOAPIAAAAQgOAPgUAAIAAAAIgBAAQgUAAgOgPIAAAAQgOgPAAgXIAAAAIAAAAgEB3TASxIgSggIASAggEB2ZASxIAAhJIAbAAQAPAAAHAEIAAAAQAIAGAAAMIAAAAQAAgMgIgGIAAAAQgHgEgPAAIAAAAIgbAAgEB2EARaQgVATAAAfIAAAAQAAgfAVgTIAAAAQATgSAdAAIAAAAQAcAAATASIAAAAQAVATAAAeIAAAAQAAgegVgTIAAAAQgTgSgcAAIAAAAQgdAAgTASgEB2pASGIANAAQALAAAAgKIAAAAQAAAKgLAAIAAAAIgNAAg");
	var mask_graphics_757 = new cjs.Graphics().p("AghUnIADgDInnljMg+OAAFQkhAAh5iWIAAAAQiwBYjiAkIAAAAQipAbjdABIAAAAMggagALIgDjLIFjkFQBSg8BbhSIAAAAQBRhJCqioIAAAAIADgCIPfuzQB+h1BDhLIAAAAQArgxAMgYIAAAAIAhjWIaiAIQCPABBgAYIAAAAQC0AtBTB9IAAAAQCRhdCVguIAAAAQCfgwCxgBIAAAAIRrAAQDWAAB8BUIAAAAIAyhXMAvLgACIAFgEIJmAAIABAEIAGAAIABgEMBHzAAAQCfAACcArIAAAAQCsAxCHBqIAAAAQCQBxBQCvIAAAAQBSC1gTDtIAAAAQgVDzhnDGIAAAAQhoDKipCMIAAAAQilCLjUBKIAAAAQjRBIjrAAIAAAAIpVAAIAADvIkOAAIAAGkgEB1tATXQgfgdAAguIAAAAQAAgsAcgcIAAAAQAegeAsAAIAAAAQAsAAAdAeIAAAAQAdAdAAArIAAAAQAAAsgdAdIAAAAQgeAdgrAAIAAAAQgqAAgdgbgEB2DASMQAAAXAOAPIAAAAQAOAPAUAAIAAAAIABAAQAUAAAOgPIAAAAQAOgPAAgXIAAAAIAAgBIAAAAIAAABIAAAAQAAAXgOAPIAAAAQgOAPgUAAIAAAAIgBAAQgUAAgOgPIAAAAQgOgPAAgXIAAAAIAAAAgEB3TASxIgSggIASAggEB2ZASxIAAhJIAbAAQAPAAAHAEIAAAAQAIAGAAAMIAAAAQAAgMgIgGIAAAAQgHgEgPAAIAAAAIgbAAgEB2EARaQgVATAAAfIAAAAQAAgfAVgTIAAAAQATgSAdAAIAAAAQAcAAATASIAAAAQAVATAAAeIAAAAQAAgegVgTIAAAAQgTgSgcAAIAAAAQgdAAgTASgEB2pASGIANAAQALAAAAgKIAAAAQAAAKgLAAIAAAAIgNAAg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:-62.3388,y:-33.125}).wait(757).to({graphics:mask_graphics_757,x:-62.3388,y:-33.125}).wait(1).to({graphics:null,x:0,y:0}).wait(9452));

	// dewtxt_obj_
	this.dewtxt = new lib.logo1_dewtxt();
	this.dewtxt.name = "dewtxt";
	this.dewtxt.parent = this;
	this.dewtxt.setTransform(-1349.2,-50.6,1,1,0,0,0,-1349.2,-50.6);
	this.dewtxt.depth = 0;
	this.dewtxt.isAttachedToCamera = 0
	this.dewtxt.isAttachedToMask = 0
	this.dewtxt.layerDepth = 0
	this.dewtxt.layerIndex = 2
	this.dewtxt.maskLayerName = 0

	var maskedShapeInstanceList = [this.dewtxt];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.dewtxt).wait(10210));

	// nited_obj_
	this.nited = new lib.logo1_nited();
	this.nited.name = "nited";
	this.nited.parent = this;
	this.nited.depth = 0;
	this.nited.isAttachedToCamera = 0
	this.nited.isAttachedToMask = 0
	this.nited.layerDepth = 0
	this.nited.layerIndex = 3
	this.nited.maskLayerName = 0

	var maskedShapeInstanceList = [this.nited];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.nited).wait(10210));

	// states_obj_
	this.states = new lib.logo1_states();
	this.states.name = "states";
	this.states.parent = this;
	this.states.depth = 0;
	this.states.isAttachedToCamera = 0
	this.states.isAttachedToMask = 0
	this.states.layerDepth = 0
	this.states.layerIndex = 4
	this.states.maskLayerName = 0

	var maskedShapeInstanceList = [this.states];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.states).wait(10210));

	// star1_obj_
	this.star1 = new lib.logo1_star1();
	this.star1.name = "star1";
	this.star1.parent = this;
	this.star1.depth = 0;
	this.star1.isAttachedToCamera = 0
	this.star1.isAttachedToMask = 0
	this.star1.layerDepth = 0
	this.star1.layerIndex = 5
	this.star1.maskLayerName = 0

	var maskedShapeInstanceList = [this.star1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.star1).wait(10210));

	// star2_obj_
	this.star2 = new lib.logo1_star2();
	this.star2.name = "star2";
	this.star2.parent = this;
	this.star2.depth = 0;
	this.star2.isAttachedToCamera = 0
	this.star2.isAttachedToMask = 0
	this.star2.layerDepth = 0
	this.star2.layerIndex = 6
	this.star2.maskLayerName = 0

	var maskedShapeInstanceList = [this.star2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.star2).wait(10210));

	// star3_obj_
	this.star3 = new lib.logo1_star3();
	this.star3.name = "star3";
	this.star3.parent = this;
	this.star3.depth = 0;
	this.star3.isAttachedToCamera = 0
	this.star3.isAttachedToMask = 0
	this.star3.layerDepth = 0
	this.star3.layerIndex = 7
	this.star3.maskLayerName = 0

	var maskedShapeInstanceList = [this.star3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.star3).wait(10210));

	// Layer_1_obj_
	this.Layer_1 = new lib.logo1_Layer_1();
	this.Layer_1.name = "Layer_1";
	this.Layer_1.parent = this;
	this.Layer_1.setTransform(-62.4,-33.1,1,1,0,0,0,-62.4,-33.1);
	this.Layer_1.depth = 0;
	this.Layer_1.isAttachedToCamera = 0
	this.Layer_1.isAttachedToMask = 0
	this.Layer_1.layerDepth = 0
	this.Layer_1.layerIndex = 8
	this.Layer_1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.Layer_1).wait(10210));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-840.2,-346.2,2273.9,589.3);


(lib.Scene_1_logo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.instance = new lib.logo1("synched",0,false);
	this.instance.parent = this;
	this.instance.setTransform(161.05,56.1,0.1785,0.1785,0,0,0,0.3,0.6);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(33).to({_off:false},0).wait(758));

}).prototype = p = new cjs.MovieClip();


// stage content:
(lib.index = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	this.___GetDepth___ = function(obj) {
		var depth = obj.depth;
		var cameraObj = this.___camera___instance;
		if(cameraObj && cameraObj.depth && obj.isAttachedToCamera)
		{
			depth += depth + cameraObj.depth;
		}
		return depth;
		}
	this.___needSorting___ = function() {
		for (var i = 0; i < this.getNumChildren() - 1; i++)
		{
			var prevDepth = this.___GetDepth___(this.getChildAt(i));
			var nextDepth = this.___GetDepth___(this.getChildAt(i + 1));
			if (prevDepth < nextDepth)
				return true;
		}
		return false;
	}
	this.___sortFunction___ = function(obj1, obj2) {
		return (this.exportRoot.___GetDepth___(obj2) - this.exportRoot.___GetDepth___(obj1));
	}
	this.on('tick', function (event){
		var curTimeline = event.currentTarget;
		if (curTimeline.___needSorting___()){
			this.sortChildren(curTimeline.___sortFunction___);
		}
	});

	// timeline functions:
	this.frame_0 = function() {
		if(this.click_btn.parent == undefined || this.click_btn.parent == this)
		this.click_btn = this.click_btn.click_btn;
		if(this.cta.parent == undefined || this.cta.parent == this)
		this.cta = this.cta.cta;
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
			//_this.cta.gotoAndPlay("off");
		
		}
	}
	this.frame_67 = function() {
		if(this.cta.parent == undefined || this.cta.parent == this)
		this.cta = this.cta.cta;
	}
	this.frame_75 = function() {
		if(this.cta.parent == undefined || this.cta.parent == this)
		this.cta = this.cta.cta;
	}
	this.frame_80 = function() {
		if(this.cta.parent == undefined || this.cta.parent == this)
		this.cta = this.cta.cta;
	}
	this.frame_85 = function() {
		this.cta.gotoAndPlay("on");
	}
	this.frame_179 = function() {
		this.cta.gotoAndPlay("on");
	}
	this.frame_359 = function() {
		this.cta.gotoAndPlay("on");
	}
	this.frame_539 = function() {
		this.cta.gotoAndPlay("on");
	}
	this.frame_790 = function() {
		this.___loopingOver___ = true;
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(67).call(this.frame_67).wait(8).call(this.frame_75).wait(5).call(this.frame_80).wait(5).call(this.frame_85).wait(94).call(this.frame_179).wait(180).call(this.frame_359).wait(180).call(this.frame_539).wait(251).call(this.frame_790).wait(1));

	// Camera
	this.___camera___instance = new lib.___Camera___();
	this.___camera___instance.name = "___camera___instance";
	this.___camera___instance.parent = this;
	this.___camera___instance.setTransform(73.05,179.25,0.2838,0.2838,0,0,0,0.6,0.6);
	this.___camera___instance.depth = 0;
	this.___camera___instance.visible = false;

	this.timeline.addTween(cjs.Tween.get(this.___camera___instance).to({regX:0,regY:0,scaleX:1,scaleY:1,x:150,y:125},105,cjs.Ease.quintOut).wait(686));

	// click_btn_obj_
	this.click_btn = new lib.Scene_1_click_btn();
	this.click_btn.name = "click_btn";
	this.click_btn.parent = this;
	this.click_btn.setTransform(150,125,1,1,0,0,0,150,125);
	this.click_btn.depth = 0;
	this.click_btn.isAttachedToCamera = 1
	this.click_btn.isAttachedToMask = 0
	this.click_btn.layerDepth = 0
	this.click_btn.layerIndex = 0
	this.click_btn.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.click_btn).wait(791));

	// border_obj_
	this.border = new lib.Scene_1_border();
	this.border.name = "border";
	this.border.parent = this;
	this.border.setTransform(150,125,1,1,0,0,0,150,125);
	this.border.depth = 0;
	this.border.isAttachedToCamera = 1
	this.border.isAttachedToMask = 0
	this.border.layerDepth = 0
	this.border.layerIndex = 1
	this.border.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.border).wait(791));

	// cta_obj_
	this.cta = new lib.Scene_1_cta();
	this.cta.name = "cta";
	this.cta.parent = this;
	this.cta.setTransform(252,215.3,1,1,0,0,0,252,215.3);
	this.cta.depth = 0;
	this.cta.isAttachedToCamera = 0
	this.cta.isAttachedToMask = 0
	this.cta.layerDepth = 0
	this.cta.layerIndex = 2
	this.cta.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.cta).wait(791));

	// logo_obj_
	this.logo = new lib.Scene_1_logo();
	this.logo.name = "logo";
	this.logo.parent = this;
	this.logo.depth = 0;
	this.logo.isAttachedToCamera = 0
	this.logo.isAttachedToMask = 0
	this.logo.layerDepth = 0
	this.logo.layerIndex = 3
	this.logo.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.logo).wait(791));

	// redTip_obj_
	this.redTip = new lib.Scene_1_redTip();
	this.redTip.name = "redTip";
	this.redTip.parent = this;
	this.redTip.depth = 0;
	this.redTip.isAttachedToCamera = 0
	this.redTip.isAttachedToMask = 0
	this.redTip.layerDepth = 0
	this.redTip.layerIndex = 4
	this.redTip.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.redTip).wait(791));

	// t1_obj_
	this.t1 = new lib.Scene_1_t1();
	this.t1.name = "t1";
	this.t1.parent = this;
	this.t1.depth = 0;
	this.t1.isAttachedToCamera = 0
	this.t1.isAttachedToMask = 0
	this.t1.layerDepth = 0
	this.t1.layerIndex = 5
	this.t1.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.t1).wait(791));

	// bottles_obj_
	this.bottles = new lib.Scene_1_bottles();
	this.bottles.name = "bottles";
	this.bottles.parent = this;
	this.bottles.depth = 0;
	this.bottles.isAttachedToCamera = 0
	this.bottles.isAttachedToMask = 0
	this.bottles.layerDepth = 0
	this.bottles.layerIndex = 6
	this.bottles.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.bottles).wait(791));

	// rightStrip_obj_
	this.rightStrip = new lib.Scene_1_rightStrip();
	this.rightStrip.name = "rightStrip";
	this.rightStrip.parent = this;
	this.rightStrip.depth = 0;
	this.rightStrip.isAttachedToCamera = 0
	this.rightStrip.isAttachedToMask = 0
	this.rightStrip.layerDepth = 0
	this.rightStrip.layerIndex = 7
	this.rightStrip.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.rightStrip).wait(791));

	// topBg_obj_
	this.topBg = new lib.Scene_1_topBg();
	this.topBg.name = "topBg";
	this.topBg.parent = this;
	this.topBg.depth = 0;
	this.topBg.isAttachedToCamera = 0
	this.topBg.isAttachedToMask = 0
	this.topBg.layerDepth = 0
	this.topBg.layerIndex = 8
	this.topBg.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.topBg).wait(791));

	// middleBG_obj_
	this.middleBG = new lib.Scene_1_middleBG();
	this.middleBG.name = "middleBG";
	this.middleBG.parent = this;
	this.middleBG.depth = 0;
	this.middleBG.isAttachedToCamera = 0
	this.middleBG.isAttachedToMask = 0
	this.middleBG.layerDepth = 0
	this.middleBG.layerIndex = 9
	this.middleBG.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.middleBG).wait(791));

	// bg_obj_
	this.bg = new lib.Scene_1_bg();
	this.bg.name = "bg";
	this.bg.parent = this;
	this.bg.setTransform(150,125,1,1,0,0,0,150,125);
	this.bg.depth = 0;
	this.bg.isAttachedToCamera = 1
	this.bg.isAttachedToMask = 0
	this.bg.layerDepth = 0
	this.bg.layerIndex = 10
	this.bg.maskLayerName = 0

	this.timeline.addTween(cjs.Tween.get(this.bg).wait(791));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-199,-25.6,859,543.6);
// library properties:
lib.properties = {
	id: 'D98ADC66E0D0174996748FF0045F62BB',
	width: 300,
	height: 250,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/bannerPiecesMore.png?1561675998718", id:"bannerPiecesMore"},
		{src:"images/bgTop1.png?1561675998718", id:"bgTop1"},
		{src:"images/bottle1.png?1561675998718", id:"bottle1"},
		{src:"images/bottle2.png?1561675998718", id:"bottle2"},
		{src:"images/bottle3.png?1561675998718", id:"bottle3"},
		{src:"images/bottlesWhite.png?1561675998718", id:"bottlesWhite"},
		{src:"images/redTip.png?1561675998718", id:"redTip"},
		{src:"images/stripRight.png?1561675998718", id:"stripRight"}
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


// Virtual camera API : 

AdobeAn.VirtualCamera = new function() {
	var _camera = new Object();
	function VirtualCamera(timeline) {
	this.timeline = timeline;
	this.camera = timeline.___camera___instance;
	this.centerX = lib.properties.width / 2;
	this.centerY = lib.properties.height / 2;
	this.camAxisX = this.camera.x;
	this.camAxisY = this.camera.y;
	if(timeline.___camera___instance == null || timeline.___camera___instance == undefined )
	{
		timeline.___camera___instance = new cjs.MovieClip();
		timeline.___camera___instance.visible = false;
		timeline.___camera___instance.parent = timeline;
		timeline.___camera___instance.setTransform(this.centerX, this.centerY);
	}
	this.camera = timeline.___camera___instance;
}

VirtualCamera.prototype.moveBy = function(x, y, z) {
z = typeof z !== 'undefined' ? z : 0;
	var position = this.___getCamPosition___();
	var rotAngle = this.getRotation()*Math.PI/180;
	var sinTheta = Math.sin(rotAngle);
	var cosTheta = Math.cos(rotAngle);
	var offX= x*cosTheta + y*sinTheta;
	var offY = y*cosTheta - x*sinTheta;
	this.camAxisX = this.camAxisX - x;
	this.camAxisY = this.camAxisY - y;
	var posX = position.x + offX;
	var posY = position.y + offY;
	this.camera.x = this.centerX - posX;
	this.camera.y = this.centerY - posY;
	this.camera.depth += z;
};

VirtualCamera.prototype.setPosition = function(x, y, z) {
	z = typeof z !== 'undefined' ? z : 0;

	const MAX_X = 10000;
	const MIN_X = -10000;
	const MAX_Y = 10000;
	const MIN_Y = -10000;
	const MAX_Z = 10000;
	const MIN_Z = -5000;

	if(x > MAX_X)
	  x = MAX_X;
	else if(x < MIN_X)
	  x = MIN_X;
	if(y > MAX_Y)
	  y = MAX_Y;
	else if(y < MIN_Y)
	  y = MIN_Y;
	if(z > MAX_Z)
	  z = MAX_Z;
	else if(z < MIN_Z)
	  z = MIN_Z;

	var rotAngle = this.getRotation()*Math.PI/180;
	var sinTheta = Math.sin(rotAngle);
	var cosTheta = Math.cos(rotAngle);
	var offX= x*cosTheta + y*sinTheta;
	var offY = y*cosTheta - x*sinTheta;
	
	this.camAxisX = this.centerX - x;
	this.camAxisY = this.centerY - y;
	this.camera.x = this.centerX - offX;
	this.camera.y = this.centerY - offY;
	this.camera.depth = z;
};

VirtualCamera.prototype.getPosition = function() {
	var loc = new Object();
	loc['x'] = this.centerX - this.camAxisX;
	loc['y'] = this.centerY - this.camAxisY;
	loc['z'] = this.camera.depth;
	return loc;
};

VirtualCamera.prototype.resetPosition = function() {
	this.setPosition(0, 0);
};

VirtualCamera.prototype.zoomBy = function(zoom) {
	this.setZoom( (this.getZoom() * zoom) / 100);
};

VirtualCamera.prototype.setZoom = function(zoom) {
	const MAX_zoom = 10000;
	const MIN_zoom = 1;
	if(zoom > MAX_zoom)
	zoom = MAX_zoom;
	else if(zoom < MIN_zoom)
	zoom = MIN_zoom;
	this.camera.scaleX = 100 / zoom;
	this.camera.scaleY = 100 / zoom;
};

VirtualCamera.prototype.getZoom = function() {
	return 100 / this.camera.scaleX;
};

VirtualCamera.prototype.resetZoom = function() {
	this.setZoom(100);
};

VirtualCamera.prototype.rotateBy = function(angle) {
	this.setRotation( this.getRotation() + angle );
};

VirtualCamera.prototype.setRotation = function(angle) {
	const MAX_angle = 180;
	const MIN_angle = -179;
	if(angle > MAX_angle)
		angle = MAX_angle;
	else if(angle < MIN_angle)
		angle = MIN_angle;
	this.camera.rotation = -angle;
};

VirtualCamera.prototype.getRotation = function() {
	return -this.camera.rotation;
};

VirtualCamera.prototype.resetRotation = function() {
this.setRotation(0);
};

VirtualCamera.prototype.reset = function() {
	this.resetPosition();
	this.resetZoom();
	this.resetRotation();
	this.unpinCamera();
};
VirtualCamera.prototype.setZDepth = function(zDepth) {
	const MAX_zDepth = 10000;
	const MIN_zDepth = -5000;
	if(zDepth > MAX_zDepth)
		zDepth = MAX_zDepth;
	else if(zDepth < MIN_zDepth)
		zDepth = MIN_zDepth;
	this.camera.depth = zDepth;
}
VirtualCamera.prototype.getZDepth = function() {
	return this.camera.depth;
}
VirtualCamera.prototype.resetZDepth = function() {
	this.camera.depth = 0;
}

VirtualCamera.prototype.pinCameraToObject = function(obj, offsetX, offsetY, offsetZ) {

	offsetX = typeof offsetX !== 'undefined' ? offsetX : 0;

	offsetY = typeof offsetY !== 'undefined' ? offsetY : 0;

	offsetZ = typeof offsetZ !== 'undefined' ? offsetZ : 0;
	if(obj === undefined)
		return;
	this.camera.pinToObject = obj;
	this.camera.pinToObject.pinOffsetX = offsetX;
	this.camera.pinToObject.pinOffsetY = offsetY;
	this.camera.pinToObject.pinOffsetZ = offsetZ;
};

VirtualCamera.prototype.setPinOffset = function(offsetX, offsetY, offsetZ) {
if(this.camera.pinToObject != undefined) {
this.camera.pinToObject.pinOffsetX = offsetX;
this.camera.pinToObject.pinOffsetY = offsetY;
this.camera.pinToObject.pinOffsetZ = offsetZ;
}
};

VirtualCamera.prototype.unpinCamera = function() {
this.camera.pinToObject = undefined;
};

this.getCamera = function(timeline) {
	timeline = typeof timeline !== 'undefined' ? timeline : null;
	if(timeline === null) timeline = exportRoot;
	if(_camera[timeline] == undefined)
	_camera[timeline] = new VirtualCamera(timeline);
	return _camera[timeline];
}

this.getCameraAsMovieClip = function(timeline) {
	timeline = typeof timeline !== 'undefined' ? timeline : null;
	if(timeline === null) timeline = exportRoot;
	return this.getCamera(timeline).camera;
}
VirtualCamera.prototype.___getCamPosition___ = function() {
	var loc = new Object();
	loc['x'] = this.centerX - this.camera.x;
	loc['y'] = this.centerY - this.camera.y;
	loc['z'] = this.depth;
	return loc;
};
}


// Layer depth API : 

AdobeAn.Layer = new function() {
	this.getLayerZDepth = function(timeline, layerName)
	{
		if(layerName === "Camera")
		layerName = "___camera___instance";
		var script = "if(timeline." + layerName + ") timeline." + layerName + ".depth; else 0;";
		return eval(script);
	}
	this.setLayerZDepth = function(timeline, layerName, zDepth)
	{
		const MAX_zDepth = 10000;
		const MIN_zDepth = -5000;
		if(zDepth > MAX_zDepth)
			zDepth = MAX_zDepth;
		else if(zDepth < MIN_zDepth)
			zDepth = MIN_zDepth;
		if(layerName === "Camera")
		layerName = "___camera___instance";
		var script = "if(timeline." + layerName + ") timeline." + layerName + ".depth = " + zDepth + ";";
		eval(script);
	}
	this.removeLayer = function(timeline, layerName)
	{
		if(layerName === "Camera")
		layerName = "___camera___instance";
		var script = "if(timeline." + layerName + ") timeline.removeChild(timeline." + layerName + ");";
		eval(script);
	}
	this.addNewLayer = function(timeline, layerName, zDepth)
	{
		if(layerName === "Camera")
		layerName = "___camera___instance";
		zDepth = typeof zDepth !== 'undefined' ? zDepth : 0;
		var layer = new createjs.MovieClip();
		layer.name = layerName;
		layer.depth = zDepth;
		layer.layerIndex = 0;
		timeline.addChild(layer);
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;