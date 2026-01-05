// src/main/java/com/example/appi/controller/PageController.java
package com.ams.appi.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import jakarta.servlet.http.HttpSession;

@Controller
public class loginController {

    @GetMapping("/login")
    public String loginPage() {
        return "login"; // returns login.html from templates
    }

    @GetMapping("/register")
    public String registerPage() {
        return "register"; // returns register.html from templates
    }

    @GetMapping("/welcome")
    public String welcomePage(HttpSession session) {
        if (session.getAttribute("id") != null) {
            return "welcome"; // user is logged in
        } else {
            return "login"; // user not logged in
        }
    }

    @GetMapping("/patient")
    public String patientPage(HttpSession session) {
        if (session.getAttribute("id") != null) {
            return "patient"; // user is logged in
        } else {
            return "login"; // user not logged in
        }
    }

    @GetMapping("/doctor")
    public String doctorPage(HttpSession session) {
        if (session.getAttribute("id") != null) {
            return "doctor"; // user is logged in
        } else {
            return "login"; // user not logged in
        }
    }

    @GetMapping("/header")
    public String headerPage() {
        return "header"; // returns patient.html from templates
    }

    @GetMapping("/bot")
    public String botPage() {
        return "bot"; // returns patient.html from templates
    }
}
