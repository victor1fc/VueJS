import { Doctor } from "@/models/Doctor";
import api from "./api-service";

export class DoctorService {
  async getAllDoctors() {
    try {
      const response = await api.get("/doctors");     
      return response;
    } catch (error) {
      console.error(error);
    }
  }

  async getDoctor(id) {
    try {
      const response = await api.get("/doctors/", id);
      return response;
    } catch (error) {
      console.error(error);
    }
  }

  async createDoctor(doctor) {
    try {
      const doc = new Doctor(0, doctor.name, doctor.image);
      const response = await api.post("/doctors", doc);
      return response;
    } catch (error) {
      console.error(error);
    }
  }

  async updateDoctor(doctor) {
    try {            
      const response = await api.put(`/doctors/${doctor.id}`, doctor);
      return response;
    } catch (error) {
      console.error(error);
    }
  }
  async deleteDoctor(id) {
    try {
      const response = await api.delete(`/doctors/${id}`);
      return response;
    } catch (error) {
      console.error(error);
    }
  }
}
