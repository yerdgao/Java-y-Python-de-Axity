package com.axity.rentacar.controller;

import com.axity.rentacar.dto.ReportSummaryDTO;
import com.axity.rentacar.service.ReportService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Ruta web para descargar los reportes operativos del negocio
@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/summary")
    public ResponseEntity<ReportSummaryDTO> getSummaryReport() {
        return ResponseEntity.ok(reportService.getBusinessReport());
    }
}
