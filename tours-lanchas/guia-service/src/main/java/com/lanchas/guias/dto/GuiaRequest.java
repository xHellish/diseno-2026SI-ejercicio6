package com.lanchas.guias.dto;

import io.micronaut.serde.annotation.Serdeable;

@Serdeable
public class GuiaRequest {
    private String nombre;
    private String telefono;
    private String comunidad;
    private Integer experiencia;
    private String nombreLancha;
    private Integer capacidadLancha;

    public GuiaRequest() {}

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }

    public String getComunidad() { return comunidad; }
    public void setComunidad(String comunidad) { this.comunidad = comunidad; }

    public Integer getExperiencia() { return experiencia; }
    public void setExperiencia(Integer experiencia) { this.experiencia = experiencia; }

    public String getNombreLancha() { return nombreLancha; }
    public void setNombreLancha(String nombreLancha) { this.nombreLancha = nombreLancha; }

    public Integer getCapacidadLancha() { return capacidadLancha; }
    public void setCapacidadLancha(Integer capacidadLancha) { this.capacidadLancha = capacidadLancha; }
}
