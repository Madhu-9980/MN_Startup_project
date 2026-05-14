package com.example.demo.service;

import com.example.demo.model.Report;
import com.example.demo.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

    public String submitReport(Report reportRequest) {
        // Validate email
        if (reportRequest.getEmail() == null || reportRequest.getEmail().trim().isEmpty()) {
            throw new RuntimeException("Email is required to submit a report");
        }
        
        // Validate description
        if (reportRequest.getDescription() == null || reportRequest.getDescription().trim().isEmpty()) {
            throw new RuntimeException("Description is required to submit a report");
        }
        
        if (reportRequest.getDescription().trim().length() < 10) {
            throw new RuntimeException("Description must be at least 10 characters long");
        }
        
        if (reportRequest.getDescription().trim().length() > 1000) {
            throw new RuntimeException("Description cannot exceed 1000 characters");
        }

        String email = reportRequest.getEmail().trim().toLowerCase();
        
        // Validate email format
        if (!email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")) {
            throw new RuntimeException("Please enter a valid email address");
        }

        // Create new report
        Report report = new Report();
        report.setEmail(email);
        report.setDescription(reportRequest.getDescription().trim());
        report.setStatus("PENDING");
        
        reportRepository.save(report);
        return "Report submitted successfully! We will review it and get back to you at " + email;
    }

    public List<Report> getAllReports() {
        return reportRepository.findAll();
    }

    public List<Report> getReportsByEmail(String email) {
        return reportRepository.findByEmail(email.trim().toLowerCase());
    }

    public List<Report> getReportsByStatus(String status) {
        return reportRepository.findByStatus(status.toUpperCase());
    }

    public Optional<Report> updateReportStatus(Long id, String status) {
        Optional<Report> reportOpt = reportRepository.findById(id);
        if (reportOpt.isPresent()) {
            Report report = reportOpt.get();
            report.setStatus(status.toUpperCase());
            reportRepository.save(report);
            return Optional.of(report);
        }
        return Optional.empty();
    }
}