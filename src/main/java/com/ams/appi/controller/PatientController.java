package com.ams.appi.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ams.appi.model.Patient;
import com.ams.appi.repository.PatientRepository;

@RestController
@RequestMapping("/api/patient")
@CrossOrigin(origins = "*") // allow frontend calls
public class PatientController {

    @Autowired
    private PatientRepository patientRepository;

    // ➕ Create new patient
    @PostMapping("/save")
    public ResponseEntity<Map<String, String>>  createPatient(@RequestBody Patient patient) {
        patientRepository.save(patient);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Data saved successfully.");
        return ResponseEntity.ok(response);
    }

    // 📋 Get all patients
    @GetMapping("/all")
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    // 🔍 Get single patient by id
    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatientById(@PathVariable String id) {
        return patientRepository.findById(id)
                .map(patient -> ResponseEntity.ok(patient))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // ✏️ Update existing patient
    @PutMapping("/{id}")
    public Patient updatePatient(@PathVariable String id, @RequestBody Patient updatedPatient) {
        updatedPatient.setId(id);
        return patientRepository.save(updatedPatient);
    }

    // ❌ Delete patient
    @DeleteMapping("/{id}")
    public void deletePatient(@PathVariable String id) {
        patientRepository.deleteById(id);
    }
}
