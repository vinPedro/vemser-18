package org.example;

import org.example.model.Apartamento;
import org.example.model.Casa;
import org.example.model.Imovel;

import java.util.ArrayList;
import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        Scanner entrada = new Scanner(System.in);
        Imovel[] imoveis = new Imovel[2];

        System.out.println("Nome do Dono: ");
        String nomeDono = entrada.nextLine();



        for (int i = 0; i < 2; i++) {

            System.out.println("Digite o endereço do imovel: ");
            String endereco = entrada.nextLine();

            System.out.println("Digite a area total do imovel: ");
            double area = Double.parseDouble(entrada.nextLine());

            System.out.println("Digite o valor base dos alugueis: ");
            double valorBase = Double.parseDouble(entrada.nextLine());

            System.out.println("Digite o tipo do imovel: 1 - Apartamento | 2 - Casa | 0 - Sair do Sistema");
            int tipoImovel = Integer.parseInt(entrada.nextLine());

            Imovel imovel = switch (tipoImovel){
                case 1 -> {
                    System.out.println("Digite o numero do andar do imovel: ");
                    int andar = Integer.parseInt(entrada.nextLine());

                    System.out.println("Digite o valor do condominio: ");
                    double valorCondominio = Double.parseDouble(entrada.nextLine());

                    yield imovel = new Apartamento(area, endereco, valorBase, andar, valorCondominio);
                }
                case 2 -> {
                    System.out.println("Digite o tamanho do quintal do imovel: ");
                    double tamanhoQuintal = Double.parseDouble(entrada.nextLine());

                    System.out.println("Digite se possui piscina: s - sim | n - não ");
                    boolean possuiPiscina = entrada.nextLine().equalsIgnoreCase("s");

                    yield imovel = new Casa(area, endereco, valorBase, possuiPiscina,  tamanhoQuintal);

                }

                default -> imovel = null;
            };

            imoveis[i] = imovel;

        }

        System.out.println("Dono: " + nomeDono);
        for(Imovel imovel: imoveis){
            System.out.println(imovel.toString());
        }

        entrada.close();
    }
}
