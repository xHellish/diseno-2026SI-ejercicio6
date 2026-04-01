package com.lanchas.reservas.dto;

import io.micronaut.serde.annotation.Serdeable;
import java.time.LocalDate;

@Serdeable
public class ReservaRequest {
    private Long tourId;
    private String nombreCliente;
    private String emailCliente;
    private Integer cantidadPersonas;
    private LocalDate fechaTour;

    public ReservaRequest() {}

    public Long getTourId() { return tourId; }
    public void setTourId(Long tourId) { this.tourId = tourId; }

    public String getNombreCliente() { return nombreCliente; }
    public void setNombreCliente(String nombreCliente) { this.nombreCliente = nombreCliente; }

    public String getEmailCliente() { return emailCliente; }
    public void setEmailCliente(String emailCliente) { this.emailCliente = emailCliente; }

    public Integer getCantidadPersonas() { return cantidadPersonas; }
    public void setCantidadPersonas(Integer cantidadPersonas) { this.cantidadPersonas = cantidadPersonas; }

    public LocalDate getFechaTour() { return fechaTour; }
    public void setFechaTour(LocalDate fechaTour) { this.fechaTour = fechaTour; }
}
