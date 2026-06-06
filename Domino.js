class Domino {
	constructor(ang, r, val1, val2, dim, num, type) {
		this.ang = ang;
		this.r = r;
		this.val = [val1, val2];
		this.dim = dim;
		this.num = num;
		this.type = type;
	}
	show() {
		push();
		rotate(this.ang);
		translate(0, this.r);
		fill(0);
		rect(0, 0, this.dim / 2, this.dim / 1.02, this.dim / 12);
		stroke(190);
		strokeWeight(this.dim / 80);
		line(-this.dim / 4.5, 0, this.dim / 4.5, 0);
		noStroke();
		fill(255);
		if (this.num == hour() % 12 && this.type == 'hours') fill(hc);
		if (this.num == minute() && this.type == 'seconds') fill(mc);
		if (this.num == second() && this.type == 'seconds') fill(sc);
		for (let k of [-1, 1]) {
			let index = int((k + 1) / 2);
			push();
			translate(0, k * this.dim / 4);
			for (let i = 0; i < 3; i++) {
				let y = (-1 + i) * this.dim / 8;
				for (let j = 0; j < 3; j++) {
					if (patterns[this.val[(k + 1) / 2]][i].charAt(j) == '1') {
						let x = (-1 + j) * this.dim / 8;
						ellipse(x, y, this.dim / 10, this.dim / 10);
					}
				}
			}
			pop();
		}
		pop();
	}
}