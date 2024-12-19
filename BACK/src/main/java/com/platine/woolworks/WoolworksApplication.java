package com.platine.woolworks;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class WoolworksApplication {

	public static void main(String[] args) {
		SpringApplication.run(WoolworksApplication.class, args);
	}

}
