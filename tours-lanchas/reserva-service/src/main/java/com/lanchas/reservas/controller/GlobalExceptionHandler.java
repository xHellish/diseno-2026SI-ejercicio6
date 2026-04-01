package com.lanchas.reservas.controller;

import io.micronaut.http.HttpResponse;
import io.micronaut.http.annotation.Controller;
import io.micronaut.http.annotation.Error;
import java.util.Map;

@Controller
public class GlobalExceptionHandler {

    @Error(global = true, exception = IllegalArgumentException.class)
    public HttpResponse<?> handleValidation(IllegalArgumentException ex) {
        return HttpResponse.badRequest(Map.of(
            "error", ex.getMessage(),
            "statusCode", 400
        ));
    }

    @Error(global = true, exception = RuntimeException.class)
    public HttpResponse<?> handleNotFound(RuntimeException ex) {
        return HttpResponse.notFound(Map.of(
            "error", ex.getMessage(),
            "statusCode", 404
        ));
    }
}
