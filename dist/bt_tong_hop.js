"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
class Flight {
    constructor(flightNumber, origin, destination, departureTime, capacity, bookedSeats = 0) {
        this.flightNumber = flightNumber;
        this.origin = origin;
        this.destination = destination;
        this.departureTime = departureTime;
        this.capacity = capacity;
        this.bookedSeats = bookedSeats;
    }
    bookSeat() {
        if (!this.isFull()) {
            this.bookedSeats++;
            return true;
        }
        return false;
    }
    isFull() {
        return this.bookedSeats >= this.capacity;
    }
}
class DomesticFlight extends Flight {
    calculateBaggageFee(weight) {
        return weight * 50000;
    }
}
class InternationalFlight extends Flight {
    calculateBaggageFee(weight) {
        return weight * 10;
    }
}
class Passenger {
    constructor(name, passportNumber) {
        this.name = name;
        this.passportNumber = passportNumber;
        this.passengerId = Passenger.nextId++;
    }
    getDetails() {
        return `${this.passengerId} - ${this.name} - ${this.passportNumber}`;
    }
}
Passenger.nextId = 1;
class Booking {
    constructor(passenger, flight, numberOfTickets) {
        this.passenger = passenger;
        this.flight = flight;
        this.numberOfTickets = numberOfTickets;
        this.bookingId = Booking.nextId++;
        this.totalCost = numberOfTickets * 100;
    }
    getBookingDetails() {
        return `${this.bookingId} - ${this.passenger.name} - ${this.flight.flightNumber} - ${this.numberOfTickets} vé - ${this.totalCost}`;
    }
}
Booking.nextId = 1;
class GenericRepository {
    constructor() {
        this.items = [];
    }
    add(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
    find(predicate) {
        return this.items.find(predicate);
    }
    findIndex(predicate) {
        return this.items.findIndex(predicate);
    }
    remove(predicate) {
        this.items = this.items.filter(i => !predicate(i));
    }
}
class AirlineManager {
    constructor() {
        this.flightRepo = new GenericRepository();
        this.passengerRepo = new GenericRepository();
        this.bookingRepo = new GenericRepository();
    }
    addFlight(flight) {
        this.flightRepo.add(flight);
    }
    addPassenger(name, passportNumber) {
        const p = new Passenger(name, passportNumber);
        this.passengerRepo.add(p);
    }
    createBooking(passengerId, flightNumber, numberOfTickets) {
        const p = this.passengerRepo.find(x => x.passengerId === passengerId);
        const f = this.flightRepo.find(x => x.flightNumber === flightNumber);
        if (!p || !f)
            return null;
        if (f.bookedSeats + numberOfTickets > f.capacity)
            return null;
        for (let i = 0; i < numberOfTickets; i++)
            f.bookSeat();
        const b = new Booking(p, f, numberOfTickets);
        this.bookingRepo.add(b);
        return b;
    }
    cancelBooking(bookingId) {
        this.bookingRepo.remove(x => x.bookingId === bookingId);
    }
    listAvailableFlights(origin, destination) {
        const flights = this.flightRepo.getAll().filter(f => f.origin === origin && f.destination === destination && !f.isFull());
        flights.forEach(f => console.log(`${f.flightNumber} - còn ${f.capacity - f.bookedSeats} ghế`));
    }
    listBookingsByPassenger(passengerId) {
        const bookings = this.bookingRepo.getAll().filter(b => b.passenger.passengerId === passengerId);
        bookings.forEach(b => console.log(b.getBookingDetails()));
    }
    calculateTotalRevenue() {
        return this.bookingRepo.getAll().reduce((s, b) => s + b.totalCost, 0);
    }
    countFlightsByType() {
        const r = this.flightRepo.getAll().reduce((a, f) => {
            if (f instanceof DomesticFlight)
                a.dom++;
            else if (f instanceof InternationalFlight)
                a.intl++;
            return a;
        }, { dom: 0, intl: 0 });
        console.log(`Nội địa: ${r.dom}, Quốc tế: ${r.intl}`);
    }
    updateFlightTime(flightNumber, newDepartureTime) {
        const f = this.flightRepo.find(x => x.flightNumber === flightNumber);
        if (f)
            f.departureTime = newDepartureTime;
    }
    getFlightPassengerList(flightNumber) {
        const b = this.bookingRepo.getAll().filter(x => x.flight.flightNumber === flightNumber);
        console.log(b.map(x => x.passenger.name).join(", "));
    }
}
const readline = __importStar(require("readline-sync"));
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
