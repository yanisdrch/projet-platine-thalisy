package com.platine.woolworks.user;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.platine.woolworks.contact.model.dto.Contact;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Async
    public void sendPasswordResetEmail(String email, String resetLink, final JSONObject messages) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);
            helper.setTo(email);
            helper.setSubject(messages.getString("email.reset"));
            String htmlContent = "<html>" +
                    "<body>" +
                    "<h1>" + messages.getString("email.reset") + "</h1>" +
                    "<p>" + messages.getString("email.hello") + "</p>" +
                    "<p>" + messages.getString("email.content") + "</p>" +
                    "<a href=\"" + resetLink + "\">" + messages.getString("email.button") + "</a>" +
                    "<p>" + messages.getString("email.thank") + "</p>" +
                    "<p>" + messages.getString("email.team") + "</p>" +
                    "</body>" +
                    "</html>";
            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Error sending password reset email", e);
        }
    }

    @Async
    public void sendEmail(Contact contact, final JSONObject messages) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            String styles = "body {" +
                    "    font-family: Arial, sans-serif;" +
                    "    background-color: #f4f4f9;" +
                    "    margin: 0;" +
                    "    padding: 0;" +
                    "    color: #333;" +
                    "}" +
                    ".email-container {" +
                    "    max-width: 600px;" +
                    "    margin: 20px auto;" +
                    "    background: #fff;" +
                    "    padding: 20px;" +
                    "    border-radius: 8px;" +
                    "    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);" +
                    "}" +
                    ".header {" +
                    "    font-size: 24px;" +
                    "    font-weight: bold;" +
                    "    margin-bottom: 10px;" +
                    "    color: #481b1a;" +
                    "}" +
                    ".content {" +
                    "    font-size: 16px;" +
                    "    line-height: 1.5;" +
                    "    color: #121212;" +
                    "}" +
                    ".recap {" +
                    "    margin-top: 20px;" +
                    "    padding: 10px;" +
                    "    background: #f0f0f0;" +
                    "    border: 1px solid #ddd;" +
                    "    border-radius: 5px;" +
                    "}" +
                    ".footer {" +
                    "    margin-top: 20px;" +
                    "    font-size: 14px;" +
                    "    color: #777;" +
                    "}";

            String htmlContent = "<!DOCTYPE html>" +
                    "<html lang='fr'>" +
                    "<head>" +
                    "    <meta charset='UTF-8'>" +
                    "    <meta name='viewport' content='width=device-width, initial-scale=1.0'>" +
                    "    <title>" +  messages.getString("email.title") + "</title>" +
                    "    <style>" + styles + "</style>" +
                    "</head>" +
                    "<body>" +
                    "    <div class='email-container'>" +
                    "        <div class='header'>" + messages.getString("email.object") + "</div>" +
                    "        <div class='content'>" +
                    "            " + messages.getString("email.hello") + " " + contact.getName() + " " + contact.getUsername() +  " !" +
                    "            <p>" + messages.getString("email.body") + "</p>" +
                    "            <p>" + messages.getString("email.recab") + "</p>" +
                    "            <div class='recap'>" +
                    "                <p><strong>Objet :</strong> " + contact.getObject() + "</p>" +
                    "                <p><strong>Message :</strong><br>" + contact.getContent() + "</p>" +
                    "            </div>" +
                    "        </div>" +
                    "        <div class='footer'>" + messages.getString("email.footer") + "</div>" +
                    "    </div>" +
                    "</body>" +
                    "</html>";

            helper.setTo(contact.getEmail());
            helper.setSubject(messages.getString("email.title"));
            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Error sending email", e);
        }
    }

}
