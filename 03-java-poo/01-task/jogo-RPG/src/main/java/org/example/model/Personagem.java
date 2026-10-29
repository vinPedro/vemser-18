package org.example.model;

public abstract class Personagem {

    private String nome;
    private int vida;
    private int nivel;

    public Personagem(int nivel, String nome) {
        this.nivel = nivel;
        this.nome = nome;
        this.vida = 10 * nivel;
    }

    public abstract double atacar();

    public int receberDano(int dano){
        if(dano >= this.getVida()){
            dano = this.getVida();
            this.setVida(0);
        } else{
            this.setVida(this.getVida()-dano);
        }
        return dano;
    }

    public int getNivel() {
        return nivel;
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    private void setVida(int vida){
        this.vida = vida;
    }
}
