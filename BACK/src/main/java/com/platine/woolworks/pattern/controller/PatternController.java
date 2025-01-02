package com.platine.woolworks.pattern.controller;

import com.platine.woolworks.pattern.BodyLengthEnum;
import com.platine.woolworks.pattern.BodyWidthEnum;
import com.platine.woolworks.pattern.GeneratedPattern;
import com.platine.woolworks.pattern.SleeveLengthEnum;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.platine.woolworks.authentication.domain.MyUserAuthentication;
import com.platine.woolworks.pattern.PDF;
import com.platine.woolworks.pattern.PatternVariables;
import com.platine.woolworks.pattern.model.CreatePattern;
import com.platine.woolworks.pattern.model.Difficulty;
import com.platine.woolworks.pattern.model.Pattern;
import com.platine.woolworks.pattern.model.TypePattern;
import com.platine.woolworks.pattern.model.UpdatePattern;
import com.platine.woolworks.pattern.model.dto.PatternDto;
import com.platine.woolworks.pattern.model.dto.PatternSimplifyDto;
import com.platine.woolworks.pattern.service.PatternService;
import com.platine.woolworks.pattern.service.StorageService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/v1/pattern")
public class PatternController {

    @Autowired
    private PatternService patternService;
    @Autowired
    private StorageService storageService;

    @Autowired
    private HttpServletRequest request;

    @Operation(summary = "Generate a pattern")
    @PostMapping(value = "/generate")
    public ResponseEntity<byte[]> generatePattern(
            @RequestParam final double needleSize,
            @RequestParam final int nbStitch,
            @RequestParam final int nbRow,
            @RequestParam final String name,
            @RequestParam final BodyLengthEnum bodyLengthEnum,
            @RequestParam final SleeveLengthEnum sleeveLengthEnum,
            @RequestParam final BodyWidthEnum bodyWidthEnum){
        final GeneratedPattern pattern = new GeneratedPattern(new PatternVariables(needleSize, nbStitch, nbRow, 150, 150, name, bodyLengthEnum, sleeveLengthEnum, bodyWidthEnum), request.getLocale().getLanguage());
        final byte[] pdf = new PDF().generateWithElement(pattern);
        return ResponseEntity.ok(pdf);
    }

    @Operation(summary = "Get all patterns")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "List of all patterns"),
        @ApiResponse(responseCode = "500", description = "Internal server error")
    })    
    @GetMapping(value = "/all", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Page<PatternSimplifyDto>> getAllPattern(
        @RequestParam(defaultValue = "0") final int page,
        @RequestParam(defaultValue = "10") final int size,
        @RequestParam(defaultValue = "") final String search,
        @RequestParam(defaultValue = "") final String type,
        @RequestParam(required= false) final String difficulty){
            final Pageable pageable = PageRequest.of(page, size);
            final Page<PatternSimplifyDto> patterns = patternService.getPatterns(pageable, search, type, difficulty).map(PatternSimplifyDto::fromPattern);
        return ResponseEntity.ok(patterns);
    }

    @Operation(summary = "Get all patterns by user")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "List of all patterns by user"),

        @ApiResponse(responseCode = "500", description = "Internal server error")
    })
    @GetMapping(value = "/user/{idUser}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Page<PatternSimplifyDto>> getPatternByUser(
        @PathVariable Long idUser,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size, 
        @RequestParam(required= false)  String search, 
        @RequestParam(required= false)   String type, 
        @RequestParam(required= false)  String difficulty){
            Pageable pageable = PageRequest.of(page, size);
            Page<PatternSimplifyDto> patterns = patternService.getPatternsByUser(idUser, pageable, search, type, difficulty).map(PatternSimplifyDto::fromPattern);
        return ResponseEntity.ok(patterns);
    }

    @Operation(summary = "Get a pattern by id")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Pattern found"),
        @ApiResponse(responseCode = "500", description = "Internal server error"),
        @ApiResponse(responseCode = "404", description = "Pattern not found")
    })
    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PatternDto> getPattern(@PathVariable Long id){
        Pattern pattern = patternService.getPattern(id);
        PatternDto patternDto = PatternDto.fromPattern(pattern);
        return ResponseEntity.ok(patternDto);
    }

    @Operation(summary = "Create a pattern")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Pattern created"),
        @ApiResponse(responseCode = "500", description = "Internal server error")
    })
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PatternDto> createPattern(
        @RequestParam("name") String name,
        @RequestParam("description") String description,
        @RequestParam("type") String type,
        @RequestParam("difficulty") String difficulty,
        @RequestParam(value = "image", required = false) MultipartFile image,
        @RequestParam(value = "pdf", required = false)  MultipartFile pdf, 
        @RequestParam(value = "imageUrl", required = false) String imageUrl,
        @RequestParam(value = "pdfUrl", required = false) String pdfUrl,
        @AuthenticationPrincipal MyUserAuthentication user) throws IOException {

        String finalImageUrl = imageUrl;
        String finalPdfUrl = pdfUrl;

        if (image != null) {
            finalImageUrl = storageService.uploadImage(image);
        }

        if (pdf != null) {
            finalPdfUrl = storageService.uploadPdf(pdf);
        }

        CreatePattern createPattern = CreatePattern.builder()
            .name(name)
            .description(description)
            .user(user)
            .type(TypePattern.valueOf(type))
            .difficulty(Difficulty.valueOf(difficulty))
            .imageUrl(finalImageUrl)
            .pdfUrl(finalPdfUrl)
            .build();

        Pattern pattern = patternService.createPattern(createPattern);
        return ResponseEntity.ok(PatternDto.fromPattern(pattern));
    }

    @Operation(summary = "Update a pattern")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Pattern updated"),
        @ApiResponse(responseCode = "500", description = "Internal server error"),
        @ApiResponse(responseCode = "404", description = "Pattern not found")
    })
    @PutMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PatternDto> updatePattern(
        @RequestParam("id") Long id,
        @RequestParam(value = "name", required = false) String name,
        @RequestParam(value = "description", required=  false) String description,
        @RequestParam(value = "type", required = false) String type,
        @RequestParam(value = "image", required = false) MultipartFile image,
        @RequestParam(value = "pdf", required = false)  MultipartFile pdf) throws IOException {

        String imageUrl = null;
        String pdfUrl = null;

        if (image != null) {
            imageUrl = storageService.uploadImage(image);
        }
        if (pdf != null) {
            pdfUrl = storageService.uploadPdf(pdf);
        }

        UpdatePattern updatePattern = UpdatePattern.builder()
            .id(id)
            .name(name)
            .description(description)
            .type(type != null ? TypePattern.valueOf(type) : null)
            .imageUrl(imageUrl)
            .pdfUrl(pdfUrl)
            .build();

        Pattern pattern = patternService.updatePattern(updatePattern);
        return ResponseEntity.ok(PatternDto.fromPattern(pattern));
    }

    @Operation(summary = "Delete a pattern")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Pattern deleted"),
        @ApiResponse(responseCode = "500", description = "Internal server error"),
        @ApiResponse(responseCode = "404", description = "Pattern not found")
    })
    @DeleteMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PatternDto> deletePattern(@PathVariable Long id){
        final Pattern pattern = patternService.deletePattern(id);
        return ResponseEntity.ok(PatternDto.fromPattern(pattern));
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload a file")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "File uploaded successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid request"),
        @ApiResponse(responseCode = "500", description = "Internal server error")
    })
    public ResponseEntity<String> uploadFile(
        @RequestParam("file") MultipartFile file,
        @RequestParam("fileType") String fileType) {
        try {
            String url;
            if ("image".equals(fileType)) {
                url = storageService.uploadImage(file);
            } else if ("pdf".equals(fileType)) {
                url = storageService.uploadPdf(file);
            } else {
                return ResponseEntity.badRequest().body("Invalid file type");
            }
            return ResponseEntity.ok(url);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error uploading file: " + e.getMessage());
        }
    }
}