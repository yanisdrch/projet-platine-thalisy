package com.platine.woolworks.user;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Async
    public void sendPasswordResetEmail(String email, String resetLink, final JSONObject messages){
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);    
            helper.setTo(email);
            helper.setSubject(messages.getString("email.reset"));
            String htmlContent = "<html>" +
                    "<body>" +
                    "<h1>" + messages.getString("email.reset") + "</h1>" +
                    "<p>"+ messages.getString("email.hello") + "</p>" +
                    "<p>" + messages.getString("email.content") + "</p>" +
                    "<a href=\"" + resetLink + "\">" + messages.getString("email.button") + "</a>" +
                    "<p>" +messages.getString("email.thank") + "</p>" +
                    "<p>" + messages.getString("email.team") + "</p>" +
                    "</body>" +
                    "</html>";
            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Error sending password reset email", e);
        }
    }
}
