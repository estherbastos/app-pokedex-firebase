# Relatório — Pokédex com React Native, Firebase e React Navigation

**Aluno(a):** Esther Diniz Bastos
**Disciplina:** Desenvolvimento Mobile — CEUB
**Data:** 10/12/2026

## 1. Descrição
Aplicativo mobile (Expo / React Native) que autentica usuários com **Firebase Authentication**, consome a API pública **PokéAPI** (lista dos 151 primeiros Pokémon), permite **buscar** por nome, ver **detalhes** (imagem, tipos, altura, peso, habilidades e status) e **favoritar**. O perfil e os favoritos de cada usuário ficam salvos no **Firestore**.

## 2. Requisitos atendidos
| Requisito | Onde está |
|---|---|
| `useState`, `useEffect` | todas as telas em `src/screens` |
| Custom hooks | `src/hooks/useAuth.js`, `src/hooks/usePokemons.js` |
| Sem classes | 100% componentes funcionais |
| Stack Navigation | `navigation/RootNavigator.js`, `navigation/HomeStack.js` |
| Drawer Navigation (ícones + "Sair") | `navigation/AppDrawer.js` |
| Loading (`ActivityIndicator` + `useState`) | `components/Loading.js` e estado `loading` nas telas |
| Telas: Login/Registro, Dashboard, Detalhes, Perfil | `src/screens` |
| API pública + lista + filtro + detalhes | `services/api.js`, `DashboardScreen`, `DetailsScreen` |
| Firebase Auth (e-mail/senha) | `LoginScreen`, `firebaseConfig.js` |
| Firestore (perfil e favoritos) | `services/userService.js` |

## 3. Estrutura de pastas
```
App.js
firebaseConfig.js
src/
  components/  Loading, PokemonItem
  screens/     Login, Dashboard, Details, Profile
  navigation/  RootNavigator, AppDrawer, HomeStack
  services/    api.js, userService.js
  hooks/       useAuth, usePokemons
  theme.js
```

## 4. Fluxo de navegação
Stack raiz: (não logado) **Login/Registro** | (logado) **Drawer** com *Início* (Stack: Dashboard → Detalhes), *Perfil* e *Sair*.

## 5. Como executar
1. Pré-requisitos: Node 18+ e o app **Expo Go** no celular (projeto em Expo SDK 58).
2. `npm install --legacy-peer-deps`
3. O arquivo `firebaseConfig.js` já está configurado com o projeto Firebase do trabalho. Para usar outro projeto, troque as credenciais no console do Firebase (Authentication por e-mail/senha e Firestore ativos).
4. `npx expo start` e leia o QR Code com o Expo Go. Se a rede bloquear a conexão, use `npx expo start --tunnel`.

### Regras do Firestore
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

## 6. Modelo de dados
`users/{uid}` → `{ name, email, favorites: [idDoPokemon, ...] }`

## 7. Testes realizados
Registro, login, persistência de sessão, carregamento da lista, busca por nome, filtro de favoritos, detalhes, favoritar e desfavoritar (persistido no Firestore), edição de perfil e logout pelo Drawer.

## 8. API utilizada
[PokéAPI](https://pokeapi.co): API pública e gratuita, sem chave de acesso.

## 9. Telas do app

<img width="739" height="1600" alt="WhatsApp Image 2026-12-10 at 19 22 35" src="https://github.com/user-attachments/assets/90f34d8e-fa7d-4ac6-83cf-8cf73ded7bc0" />
<img width="739" height="1600" alt="WhatsApp Image 2026-12-10 at 19 22 35 (1)" src="https://github.com/user-attachments/assets/993a4bbe-4132-4266-ae27-1b4e7ca7b963" />
<img width="739" height="1600" alt="WhatsApp Image 2026-12-10 at 19 22 35 (2)" src="https://github.com/user-attachments/assets/b4018bd4-b491-4b06-960a-b452e89fee80" />
<img width="739" height="1600" alt="WhatsApp Image 2026-12-10 at 19 22 36" src="https://github.com/user-attachments/assets/92cfc6db-ea83-4905-bc83-acb4632cafc2" />



