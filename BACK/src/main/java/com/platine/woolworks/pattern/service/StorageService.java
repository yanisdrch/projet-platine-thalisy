package com.platine.woolworks.pattern.service;

import lombok.extern.slf4j.Slf4j;
import okhttp3.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

@Slf4j
@Service
public class StorageService {
    private final OkHttpClient client;
    
    @Value("${supabase.url}")
    private String supabaseUrl;

    @Value("${supabase.key}")
    private String supabaseKey;

    public StorageService() {
        this.client = new OkHttpClient();
    }

    public String uploadImage(MultipartFile image) throws IOException {
        String imageName = UUID.randomUUID().toString() + ".jpg";
        
        RequestBody requestBody = new MultipartBody.Builder()
            .setType(MultipartBody.FORM)
            .addFormDataPart("file", imageName,
                RequestBody.create(image.getBytes(), MediaType.parse("image/jpeg")))
            .build();

        Request request = new Request.Builder()
            .url(supabaseUrl + "/storage/v1/object/images/" + imageName)
            .addHeader("Authorization", "Bearer " + supabaseKey)
            .post(requestBody)
            .build();

        try (final Response response = client.newCall(request).execute()) {
            if (!response.isSuccessful()) {
                log.error("failed to upload image into Supabase: " + response.code() + " " + response.toString());
                throw new IOException("Failed to upload image to Supabase due to:" + response.code());
            }
            return supabaseUrl + "/storage/v1/object/public/images/" + imageName;
        }
    }

    public String uploadPdf(MultipartFile pdf) throws IOException {
        String pdfName = UUID.randomUUID().toString() + ".pdf";
        
        RequestBody requestBody = new MultipartBody.Builder()
            .setType(MultipartBody.FORM)
            .addFormDataPart("file", pdfName,
                RequestBody.create(pdf.getBytes(), MediaType.parse("application/pdf")))
            .build();

        Request request = new Request.Builder()
            .url(supabaseUrl + "/storage/v1/object/patterns/" + pdfName)
            .addHeader("Authorization", "Bearer " + supabaseKey)
            .post(requestBody)
            .build();

        try (Response response = client.newCall(request).execute()) {
            if (!response.isSuccessful()) {
                throw new IOException("Failed to upload PDF to Supabase");
            }
            return supabaseUrl + "/storage/v1/object/public/patterns/" + pdfName;
        }
    }
}
