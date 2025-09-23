package com.ams.appi.controller;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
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
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;


import com.ams.appi.model.Patient;
import com.ams.appi.repository.PatientRepository;

import jakarta.servlet.http.HttpServletResponse;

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
    @PutMapping("/update/{id}")
    public ResponseEntity<Map<String, String>> updatePatient(
            @PathVariable String id,
            @RequestBody Patient updatedPatient) {
        
        Map<String, String> response = new HashMap<>();

        if (patientRepository.existsById(id)) {
            updatedPatient.setId(id); // ensure ID stays the same
            patientRepository.save(updatedPatient);

            response.put("message", "Patient updated successfully.");
            return ResponseEntity.ok(response);
        } else {
            response.put("message", "Patient not found.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }


    // ❌ Delete patient
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Map<String, String>> deletePatient(@PathVariable String id) {
        Map<String, String> response = new HashMap<>();
        if (patientRepository.existsById(id)) {
            patientRepository.deleteById(id);
            response.put("message", "Patient deleted successfully.");
            return ResponseEntity.ok(response);
        } else {
            //return ResponseEntity.notFound().build(); // ✅ 404 if patient not found
            response.put("message", "Patient record not found.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }

    @GetMapping("/export/excel")
    public void exportPatientsToExcel(HttpServletResponse response) throws IOException {
        response.setContentType("application/octet-stream");
        String headerKey = "Content-Disposition";
        String headerValue = "attachment; filename=patients.xlsx";
        response.setHeader(headerKey, headerValue);

        List<Patient> patients = patientRepository.findAll();

        // Create workbook and sheet
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Patients");

        // Header row
        Row headerRow = sheet.createRow(0);
        String[] columns = {"ID", "First Name", "Last Name", "DOB", "Gender", "Phone", "Email", "Status", "Doctor"};
        for (int i = 0; i < columns.length; i++) {
            Cell cell = headerRow.createCell(i);
            cell.setCellValue(columns[i]);
        }

        // Data rows
        int rowIdx = 1;
        for (Patient p : patients) {
            Row row = sheet.createRow(rowIdx++);
            row.createCell(0).setCellValue(p.getId());
            row.createCell(1).setCellValue(p.getFirstName());
            row.createCell(2).setCellValue(p.getLastName());
            row.createCell(3).setCellValue(p.getDateOfBirth());
            row.createCell(4).setCellValue(p.getGender());
            row.createCell(5).setCellValue(p.getPhone());
            row.createCell(6).setCellValue(p.getEmail());
            row.createCell(7).setCellValue(p.getHealthStatus());
            row.createCell(8).setCellValue(p.getAssignedDoctor());
        }

        workbook.write(response.getOutputStream());
        workbook.close();
    }


}
