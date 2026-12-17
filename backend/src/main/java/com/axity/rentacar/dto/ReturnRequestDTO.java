package com.axity.rentacar.dto;

// Datos que se mandan cuando el cliente regresa el carro al local
public class ReturnRequestDTO {

    private boolean hasMechanicalFailure;
    private String returnNotes;

    public boolean isHasMechanicalFailure() { return hasMechanicalFailure; }
    public void setHasMechanicalFailure(boolean hasMechanicalFailure) { this.hasMechanicalFailure = hasMechanicalFailure; }
    public String getReturnNotes() { return returnNotes; }
    public void setReturnNotes(String returnNotes) { this.returnNotes = returnNotes; }
}
