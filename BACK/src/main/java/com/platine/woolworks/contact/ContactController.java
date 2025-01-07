package com.platine.woolworks.contact;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.platine.woolworks.Utils;
import com.platine.woolworks.contact.model.dto.Contact;
import com.platine.woolworks.user.EmailService;
import com.platine.woolworks.user.model.Response;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/v1/contact")
public class ContactController {
    
    @Autowired
    private EmailService emailService;

    @Autowired
    private HttpServletRequest request;
    

    @PostMapping
    public ResponseEntity<Response> sendEmail(@RequestBody Contact contact) {
        emailService.sendEmail(contact, Utils.addLanguage(request.getLocale().getLanguage()));
        return ResponseEntity.ok(Response.builder().message("Confirm receive the message").build());
    }
}
