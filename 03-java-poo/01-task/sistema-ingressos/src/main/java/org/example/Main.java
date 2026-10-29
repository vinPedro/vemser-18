package org.example;

import java.util.ArrayList;
import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        Scanner entrada = new Scanner(System.in);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        System.out.println("Digite o seu Nome: ");
        String nomeComprador = entrada.nextLine();
        int tipoIngresso;
        Ingresso ingresso;

        System.out.println("Digite o tipo do Ingresso: 1 - Ingresso Vip | 2 - Ingresso Meia ");
        tipoIngresso = Integer.parseInt(entrada.nextLine());

        do {
            System.out.println("Digite o nome do evento: ");
            String nomeEvento = entrada.nextLine();

            System.out.println("Digite o preço base do evento: ");
            double precoBase = Double.parseDouble(entrada.nextLine());

            ingresso = switch (tipoIngresso){
                case 1 -> {
                    System.out.println("Digite o valor do Camarote do evento: ");
                    double precoCamarote = Double.parseDouble(entrada.nextLine());

                    System.out.println("Digite se tem OpenBar: s - sim | n - não ");
                    boolean isCararote = entrada.nextLine().equalsIgnoreCase("s");
                    yield new IngressoVIP(nomeEvento, precoBase, isCararote, precoCamarote);
                }
                case 2 -> {
                    System.out.println("Digite o valor o documento comprobatorio: ");
                    String documentoCombinatorial = entrada.nextLine();

                    System.out.println("Digite o percentual do desconto: ");
                    double descontoPercentual = Double.parseDouble(entrada.nextLine());
                    yield new IngressoMeia(nomeEvento, precoBase, documentoCombinatorial, descontoPercentual);
                }
                default -> {
                    System.out.println("Entrada Invalida!");
                    yield null;
                }
            };

            ingressos.add(ingresso);

            System.out.println("Digite o tipo do Ingresso: 1 - Ingresso Vip | 2 - Ingresso | 0 - Sair");
            tipoIngresso = Integer.parseInt(entrada.nextLine());

        } while(tipoIngresso != 0);

        for (Ingresso interacao : ingressos){
            if (interacao != null){
                System.out.println(interacao.toString());
            }
        }

        entrada.close();
    }
}
