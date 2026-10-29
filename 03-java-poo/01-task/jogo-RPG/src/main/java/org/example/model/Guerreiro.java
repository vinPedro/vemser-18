package org.example.model;

public class Guerreiro extends Personagem{

    private int vidaArmadura;

    public Guerreiro(int nivel, String nome, int vidaArmadura) {
        super(nivel, nome);
        this.vidaArmadura = vidaArmadura;
    }

    @Override
    public double atacar() {
        return this.getNivel() * 1.5;
    }

    @Override
    public int receberDano(int dano){
        int danoArmadura = (int) dano / 2;
        int danoPersonagem = dano + receberDanoArmadura(danoArmadura);
        return super.receberDano(danoPersonagem);
    }

    public int receberDanoArmadura(int dano){
        if(dano > this.getVidaArmadura()){
            dano -= this.getVidaArmadura();
            this.setVidaArmadura(0);
        }else {
            this.setVidaArmadura(this.getVidaArmadura() - dano);
            dano = 0;
        }

        return dano;
    }

    public int getVidaArmadura() {
        return vidaArmadura;
    }

    public void setVidaArmadura(int vidaArmadura) {
        this.vidaArmadura = vidaArmadura;
    }
}
