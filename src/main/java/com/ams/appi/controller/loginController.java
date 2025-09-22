// src/main/java/com/example/appi/controller/PageController.java
package com.ams.appi.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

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
    public String welcomePage() {
        return "welcome"; // returns welcome.html from templates
    }

    @GetMapping("/patient")
    public String patientPage() {
        return "patient"; // returns patient.html from templates
    }

    @GetMapping("/header")
    public String headerPage() {
        return "header"; // returns patient.html from templates
    }
}
