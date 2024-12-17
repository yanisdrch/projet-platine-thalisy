package com.platine.woolworks;

import com.platine.woolworks.authentication.service.AuthenticationService;
import com.platine.woolworks.pattern.service.StorageService;
import okhttp3.OkHttpClient;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.mail.javamail.JavaMailSender;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

import java.util.Properties;

@TestConfiguration
public class TestConfig {
    @Bean
    public JavaMailSender javaMailSender() {
        return Mockito.mock(JavaMailSender.class);
    }

    @Bean
    @Primary
    public StorageService storageService() {
        return Mockito.mock(StorageService.class);
    }

    @Bean
    @Primary
    public OkHttpClient okHttpClient() {
        return new OkHttpClient();
    }

    @Value("${supabase.url}")
    private String supabaseUrl;

    @Value("${supabase.key}")
    private String supabaseKey;

    @Bean
    public Properties supabaseProperties() {
        Properties properties = new Properties();
        properties.setProperty("supabase.url", supabaseUrl);
        properties.setProperty("supabase.key", supabaseKey);
        return properties;
    }
}
