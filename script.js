class Odam {
  constructor(ism, yosh) {
    this.ism = ism;
    this.yosh = yosh;
  }

  salom() {
    console.log("Salom mening ismim " + this.ism);
  }
}

let user = new Odam("Ali", 20);
user.salom();