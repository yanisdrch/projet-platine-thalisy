package com.platine.woolworks;

import com.lowagie.text.Image;
import java.io.ByteArrayOutputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.regex.Pattern;

import org.json.JSONObject;

import com.platine.woolworks.pattern.model.Difficulty;
import com.platine.woolworks.pattern.model.TypePattern;

public class Utils {
    
    private static final String EMAIL_REGEX = "^[a-zA-Z0-9_+&*-]+(?:\\.[a-zA-Z0-9_+&*-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,7}$";
    private static final Pattern EMAIL_PATTERN = Pattern.compile(EMAIL_REGEX);

    public static boolean isValidEmail(String email) {
        if (email == null) {
            return false;
        }
        return EMAIL_PATTERN.matcher(email).matches();
    }

    public static JSONObject addLanguage(String language) {
        final String content;
        String fileName = "i18n/messages_" + language + ".json";
        try (InputStream inputStream = Utils.class.getClassLoader().getResourceAsStream(fileName)) {
            if (inputStream == null) {
                fileName = "i18n/messages_en.json";
            }
            content = new String(inputStream.readAllBytes(), StandardCharsets.UTF_8);
        } catch (IOException e) {
            throw new RuntimeException("Erreur lors de la lecture du fichier JSON : " + fileName, e);
        }
        return new JSONObject(content);
    }

    public static TypePattern toTypePattern(String type) {
        TypePattern typePattern = null;
        if (type != null && !type.isEmpty()) {
            try {
                typePattern = TypePattern.valueOf(type.toUpperCase());
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException("Invalid type value: " + type);
            }
        }
        return typePattern;
    }

    public static Difficulty toDifficulty(final String difficulty) {
        Difficulty difficultyEnum = null;
        if (difficulty != null && !difficulty.isEmpty()) {
            try {
                difficultyEnum = Difficulty.valueOf(difficulty.toUpperCase());
            } catch (final IllegalArgumentException e) {
                throw new IllegalArgumentException("Invalid difficulty value: " + difficulty);
            }
        }
        return difficultyEnum;
    }

    public static Image loadImage(final String path){
        ClassLoader classLoader = Thread.currentThread().getContextClassLoader();
        if(classLoader == null){
            classLoader = Utils.class.getClassLoader();
        }
        final InputStream inputStream = classLoader.getResourceAsStream(path);
        if (inputStream == null) {
            try {
                throw new FileNotFoundException("Resource not found: " + path);
            } catch (FileNotFoundException e) {
                throw new RuntimeException(e);
            }
        }
        // transform the byte into Image
        final ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        final byte[] buffer = new byte[1024];
        int length;
        try{
            while ((length = inputStream.read(buffer)) != -1) {
                byteArrayOutputStream.write(buffer, 0, length);
            }
            inputStream.close();
            return Image.getInstance(byteArrayOutputStream.toByteArray());
        }
        catch (final Exception e){
            throw new RuntimeException("Exception when loading image: " + e.getMessage());
        }
    }

}
