package com.lanchas.guias.controller;

import com.lanchas.guias.dto.GuiaRequest;
import com.lanchas.guias.model.Guia;
import com.lanchas.guias.service.GuiaService;
import io.micronaut.http.HttpResponse;
import io.micronaut.http.annotation.*;
import jakarta.inject.Inject;
import java.util.List;

@Controller("/guias")
public class GuiaController {

    @Inject
    private GuiaService guiaService;

    @Get
    public List<Guia> listar() {
        return guiaService.listarGuiasActivos();
    }

    @Get("/{id}")
    public Guia obtener(Long id) {
        return guiaService.obtenerGuia(id);
    }

    @Post
    public HttpResponse<Guia> crear(@Body GuiaRequest request) {
        Guia guia = guiaService.crearGuia(request);
        return HttpResponse.created(guia);
    }

    @Put("/{id}")
    public Guia actualizar(Long id, @Body GuiaRequest request) {
        return guiaService.actualizarGuia(id, request);
    }
}
