abstract class Flight {
  constructor(
    public flightNumber: string,
    public origin: string,
    public destination: string,
    public departureTime: Date,
    public capacity: number,
    public bookedSeats: number = 0
  ) {}
  bookSeat(): boolean {
    if (!this.isFull()) {
      this.bookedSeats++;
      return true;
    }
    return false;
  }
  isFull(): boolean {
    return this.bookedSeats >= this.capacity;
  }
  abstract calculateBaggageFee(weight: number): number;
}

class DomesticFlight extends Flight {
  calculateBaggageFee(weight: number): number {
    return weight * 50000;
  }
}

class InternationalFlight extends Flight {
  calculateBaggageFee(weight: number): number {
    return weight * 10;
  }
}

class Passenger {
  static nextId = 1;
  passengerId: number;
  constructor(public name: string, public passportNumber: string) {
    this.passengerId = Passenger.nextId++;
  }
  getDetails(): string {
    return `${this.passengerId} - ${this.name} - ${this.passportNumber}`;
  }
}

class Booking {
  static nextId = 1;
  bookingId: number;
  totalCost: number;
  constructor(
    public passenger: Passenger,
    public flight: Flight,
    public numberOfTickets: number
  ) {
    this.bookingId = Booking.nextId++;
    this.totalCost = numberOfTickets * 100;
  }
  getBookingDetails(): string {
    return `${this.bookingId} - ${this.passenger.name} - ${this.flight.flightNumber} - ${this.numberOfTickets} vé - ${this.totalCost}`;
  }
}

class GenericRepository<T> {
  private items: T[] = [];
  add(item: T): void {
    this.items.push(item);
  }
  getAll(): T[] {
    return this.items;
  }
  find(predicate: (item: T) => boolean): T | undefined {
    return this.items.find(predicate);
  }
  findIndex(predicate: (item: T) => boolean): number {
    return this.items.findIndex(predicate);
  }
  remove(predicate: (item: T) => boolean): void {
    this.items = this.items.filter(i => !predicate(i));
  }
}

class AirlineManager {
  private flightRepo = new GenericRepository<Flight>();
  private passengerRepo = new GenericRepository<Passenger>();
  private bookingRepo = new GenericRepository<Booking>();

  addFlight(flight: Flight): void {
    this.flightRepo.add(flight);
  }
  addPassenger(name: string, passportNumber: string): void {
    const p = new Passenger(name, passportNumber);
    this.passengerRepo.add(p);
  }
  createBooking(passengerId: number, flightNumber: string, numberOfTickets: number): Booking | null {
    const p = this.passengerRepo.find(x => x.passengerId === passengerId);
    const f = this.flightRepo.find(x => x.flightNumber === flightNumber);
    if (!p || !f) return null;
    if (f.bookedSeats + numberOfTickets > f.capacity) return null;
    for (let i = 0; i < numberOfTickets; i++) f.bookSeat();
    const b = new Booking(p, f, numberOfTickets);
    this.bookingRepo.add(b);
    return b;
  }
  cancelBooking(bookingId: number): void {
    this.bookingRepo.remove(x => x.bookingId === bookingId);
  }
  listAvailableFlights(origin: string, destination: string): void {
    const flights = this.flightRepo.getAll().filter(f => f.origin === origin && f.destination === destination && !f.isFull());
    flights.forEach(f => console.log(`${f.flightNumber} - còn ${f.capacity - f.bookedSeats} ghế`));
  }
  listBookingsByPassenger(passengerId: number): void {
    const bookings = this.bookingRepo.getAll().filter(b => b.passenger.passengerId === passengerId);
    bookings.forEach(b => console.log(b.getBookingDetails()));
  }
  calculateTotalRevenue(): number {
    return this.bookingRepo.getAll().reduce((s, b) => s + b.totalCost, 0);
  }
  countFlightsByType(): void {
    const r = this.flightRepo.getAll().reduce((a, f) => {
      if (f instanceof DomesticFlight) a.dom++;
      else if (f instanceof InternationalFlight) a.intl++;
      return a;
    }, { dom: 0, intl: 0 });
    console.log(`Nội địa: ${r.dom}, Quốc tế: ${r.intl}`);
  }
  updateFlightTime(flightNumber: string, newDepartureTime: Date): void {
    const f = this.flightRepo.find(x => x.flightNumber === flightNumber);
    if (f) f.departureTime = newDepartureTime;
  }
  getFlightPassengerList(flightNumber: string): void {
    const b = this.bookingRepo.getAll().filter(x => x.flight.flightNumber === flightNumber);
    console.log(b.map(x => x.passenger.name).join(", "));
  }
}

import * as readline from "readline-sync";

const manager = new AirlineManager();

while (true) {
  console.log("\n1. Thêm hành khách");
  console.log("2. Thêm chuyến bay");
  console.log("3. Đặt vé");
  console.log("4. Hủy vé");
  console.log("5. Xem chuyến bay trống");
  console.log("6. Xem vé của hành khách");
  console.log("7. Doanh thu");
  console.log("8. Đếm chuyến bay");
  console.log("9. Cập nhật giờ bay");
  console.log("10. DS hành khách theo chuyến");
  console.log("0. Thoát");
  const c = readline.questionInt("Chọn: ");
  switch (c) {
    case 1:
      manager.addPassenger(readline.question("Tên: "), readline.question("Hộ chiếu: "));
      break;
    case 2:
      const t = readline.question("Loại (D/I): ");
      const f = readline.question("Mã: ");
      const o = readline.question("Điểm đi: ");
      const d = readline.question("Điểm đến: ");
      const cap = readline.questionInt("Sức chứa: ");
      manager.addFlight(t === "D" ? new DomesticFlight(f, o, d, new Date(), cap) : new InternationalFlight(f, o, d, new Date(), cap));
      break;
    case 3:
      const pid = readline.questionInt("ID hành khách: ");
      const fn = readline.question("Mã chuyến bay: ");
      const n = readline.questionInt("Số vé: ");
      const b = manager.createBooking(pid, fn, n);
      console.log(b ? b.getBookingDetails() : "Lỗi");
      break;
    case 4:
      manager.cancelBooking(readline.questionInt("ID booking: "));
      break;
    case 5:
      manager.listAvailableFlights(readline.question("Điểm đi: "), readline.question("Điểm đến: "));
      break;
    case 6:
      manager.listBookingsByPassenger(readline.questionInt("ID hành khách: "));
      break;
    case 7:
      console.log(manager.calculateTotalRevenue());
      break;
    case 8:
      manager.countFlightsByType();
      break;
    case 9:
      manager.updateFlightTime(readline.question("Mã chuyến bay: "), new Date());
      break;
    case 10:
      manager.getFlightPassengerList(readline.question("Mã chuyến bay: "));
      break;
    case 0:
      process.exit();
  }
}
