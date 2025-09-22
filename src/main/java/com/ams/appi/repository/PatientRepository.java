package com.ams.appi.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.ams.appi.model.Patient;

public interface PatientRepository extends MongoRepository<Patient, String> {
}
