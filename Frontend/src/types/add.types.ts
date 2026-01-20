import type {Vehicle} from "./vehicle.types.ts";

export interface AddForm {
    brand: string;
    model: string;
    price: string;
    fuel: Vehicle["fuel"] | "";
    mileage: string;
    gearbox: Vehicle["gearbox"] | "";
    location: string;
    body_type: Vehicle["bodyType"] | "";
    year: string;
    drive_mode: Vehicle["driveMode"] | "";
    color: Vehicle["color"] | "";
    title: string;
    description: string;
}