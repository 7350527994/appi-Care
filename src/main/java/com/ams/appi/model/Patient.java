package com.ams.appi.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "patient")
public class Patient {

    @Id
    private String id;

    // Basic info
    private String firstName;
    private String middleName;
    private String lastName;
    private String dateOfBirth; // could use LocalDate
    private Integer age;
    private String gender;
    private String bloodType;
    private String maritalStatus;
    private String nationality;
    private String occupation;
    private String govIdType;
    private String govIdNo;

    // Contact info
    private String phone;
    private String email;
    private String address;
    private String city;
    private String state;
    private String zipCode;

    // Emergency contact
    private String emergencyName;
    private String emergencyRelation;
    private String emergencyPhone;

    // Medical info
    private String assignedDoctor;
    private String insuranceProvider;
    private String insuranceNumber;
    private String allergies;
    private String medications;
    private String medicalHistory;
    private String healthStatus;

    // Appointment info
    private String pastAppointmentDate;
    private String visitedDoctor;
    private String comments;
    private String apppointmentDate;
    private String curComments;

    // Additional info
    private String visitReason;
    private String additionalNotes;

    // --- Getters and Setters ---

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getMiddleName() { return middleName; }
    public void setMiddleName(String middleName) { this.middleName = middleName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(String dateOfBirth) { this.dateOfBirth = dateOfBirth; }

    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getBloodType() { return bloodType; }
    public void setBloodType(String bloodType) { this.bloodType = bloodType; }

    public String getMaritalStatus() { return maritalStatus; }
    public void setMaritalStatus(String maritalStatus) { this.maritalStatus = maritalStatus; }

    public String getNationality() { return nationality; }
    public void setNationality(String nationality) { this.nationality = nationality; }

    public String getOccupation() { return occupation; }
    public void setOccupation(String occupation) { this.occupation = occupation; }

    public String getGovIdType() { return govIdType; }
    public void setGovIdType(String govIdType) { this.govIdType = govIdType; }

    public String getGovIdNo() { return govIdNo; }
    public void setGovIdNo(String govIdNo) { this.govIdNo = govIdNo; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getZipCode() { return zipCode; }
    public void setZipCode(String zipCode) { this.zipCode = zipCode; }

    public String getEmergencyName() { return emergencyName; }
    public void setEmergencyName(String emergencyName) { this.emergencyName = emergencyName; }

    public String getEmergencyRelation() { return emergencyRelation; }
    public void setEmergencyRelation(String emergencyRelation) { this.emergencyRelation = emergencyRelation; }

    public String getEmergencyPhone() { return emergencyPhone; }
    public void setEmergencyPhone(String emergencyPhone) { this.emergencyPhone = emergencyPhone; }

    public String getAssignedDoctor() { return assignedDoctor; }
    public void setAssignedDoctor(String assignedDoctor) { this.assignedDoctor = assignedDoctor; }

    public String getInsuranceProvider() { return insuranceProvider; }
    public void setInsuranceProvider(String insuranceProvider) { this.insuranceProvider = insuranceProvider; }

    public String getInsuranceNumber() { return insuranceNumber; }
    public void setInsuranceNumber(String insuranceNumber) { this.insuranceNumber = insuranceNumber; }

    public String getAllergies() { return allergies; }
    public void setAllergies(String allergies) { this.allergies = allergies; }

    public String getMedications() { return medications; }
    public void setMedications(String medications) { this.medications = medications; }

    public String getMedicalHistory() { return medicalHistory; }
    public void setMedicalHistory(String medicalHistory) { this.medicalHistory = medicalHistory; }

    public String getHealthStatus() { return healthStatus; }
    public void setHealthStatus(String healthStatus) { this.healthStatus = healthStatus; }

    public String getPastAppointmentDate() { return pastAppointmentDate; }
    public void setPastAppointmentDate(String pastAppointmentDate) { this.pastAppointmentDate = pastAppointmentDate; }

    public String getVisitedDoctor() { return visitedDoctor; }
    public void setVisitedDoctor(String visitedDoctor) { this.visitedDoctor = visitedDoctor; }

    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }

    public String getApppointmentDate() { return apppointmentDate; }
    public void setApppointmentDate(String apppointmentDate) { this.apppointmentDate = apppointmentDate; }

    public String getCurComments() { return curComments; }
    public void setCurComments(String curComments) { this.curComments = curComments; }

    public String getVisitReason() { return visitReason; }
    public void setVisitReason(String visitReason) { this.visitReason = visitReason; }

    public String getAdditionalNotes() { return additionalNotes; }
    public void setAdditionalNotes(String additionalNotes) { this.additionalNotes = additionalNotes; }
}
