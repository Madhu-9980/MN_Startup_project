package com.example.demo.controller;

import com.example.demo.model.Report;
import com.example.demo.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @PostMapping("/submit")
    public ResponseEntity<Map<String, String>> submitReport(@RequestBody Report reportRequest) {
        try {
            String response = reportService.submitReport(reportRequest);
            Map<String, String> jsonResponse = Map.of("message", response);
            return ResponseEntity.ok(jsonResponse);
        } catch (RuntimeException e) {
            Map<String, String> errorResponse = Map.of("message", e.getMessage());
            
            // Return different status codes based on error type
            if (e.getMessage().contains("required") || e.getMessage().contains("must be") || 
                e.getMessage().contains("cannot exceed") || e.getMessage().contains("valid email")) {
                return ResponseEntity.badRequest().body(errorResponse); // Bad Request
            } else {
                return ResponseEntity.status(500).body(errorResponse); // Internal Server Error
            }
        }
    }

    @GetMapping
    public ResponseEntity<List<Report>> getAllReports() {
        List<Report> reports = reportService.getAllReports();
        return ResponseEntity.ok(reports);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<List<Report>> getReportsByEmail(@PathVariable String email) {
        List<Report> reports = reportService.getReportsByEmail(email);
        return ResponseEntity.ok(reports);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Report>> getReportsByStatus(@PathVariable String status) {
        List<Report> reports = reportService.getReportsByStatus(status);
        return ResponseEntity.ok(reports);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateReportStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        try {
            String status = statusUpdate.get("status");
            if (status == null || status.trim().isEmpty()) {
                Map<String, Object> errorResponse = Map.of("message", "Status is required");
                return ResponseEntity.badRequest().body(errorResponse);
            }

            Optional<Report> updatedReport = reportService.updateReportStatus(id, status);
            if (updatedReport.isPresent()) {
                Map<String, Object> successResponse = Map.of(
                    "message", "Report status updated successfully",
                    "report", updatedReport.get()
                );
                return ResponseEntity.ok(successResponse);
            } else {
                Map<String, Object> errorResponse = Map.of("message", "Report not found");
                return ResponseEntity.status(404).body(errorResponse);
            }
        } catch (Exception e) {
            Map<String, Object> errorResponse = Map.of("message", "Failed to update report status");
            return ResponseEntity.status(500).body(errorResponse);
        }
    }
}