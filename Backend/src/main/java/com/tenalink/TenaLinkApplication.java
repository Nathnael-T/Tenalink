package com.tenalink;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.tenalink")
public class TenaLinkApplication {
    public static void main(String[] args) {
        SpringApplication.run(TenaLinkApplication.class, args);
    }
}
