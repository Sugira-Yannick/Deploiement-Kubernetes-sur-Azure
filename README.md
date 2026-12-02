# Kubernetes sur Azure (AKS)

Déploiement d'une application trois tiers sur Azure Kubernetes Service : frontend Nginx exposé sur Internet, API Node.js et PostgreSQL internes, puis montée en charge du backend.

**Rapport en ligne :** https://sugira-yannick.github.io/Deploiement-Kubernetes-sur-Azure/

## Architecture

```text
Internet
   │
   ▼  Service LoadBalancer (IP publique Azure)
frontend   Nginx
   │  Service ClusterIP
   ▼
backend    Node.js, API REST     ← scalé de 1 à 3 réplicas
   │  Service ClusterIP
   ▼
postgres   PostgreSQL            ← identifiants dans un Secret
```

Les manifests sont dans le rapport (`00-namespace` à `04-frontend`). Tout tourne dans le namespace `tp-k8s` d'un cluster `aks-gr9-tp` (Central US, nœud `Standard_D2s_v3`, identité managée).

## Mise en place

```bash
az aks create --resource-group GR-9 --name aks-gr9-tp --location centralus \
  --node-count 1 --node-vm-size Standard_D2s_v3 \
  --enable-managed-identity --generate-ssh-keys
az aks get-credentials --resource-group GR-9 --name aks-gr9-tp --overwrite-existing
kubectl apply -f k8s/00-namespace.yaml -f k8s/01-secret.yaml -f k8s/02-postgres.yaml \
              -f k8s/03-backend.yaml -f k8s/04-frontend.yaml
kubectl scale deployment backend --replicas=3 -n tp-k8s
```

## Ce qui a coincé, et comment

| Problème | Cause | Correction |
|---|---|---|
| Docker Desktop ne démarre pas | virtualisation désactivée sur le poste | plus aucune dépendance à un moteur Docker local |
| Création d'un ACR refusée | provider `Microsoft.ContainerRegistry` non enregistré, pas les droits | images publiques, code applicatif injecté par ConfigMap |
| `Standard_B2s` rejeté | SKU non autorisé dans la souscription | passage en `Standard_D2s_v3` |
| PostgreSQL en CrashLoopBackOff | `initdb` refuse un volume contenant `lost+found` | `PGDATA=/var/lib/postgresql/data/pgdata` |
| Backend en CrashLoopBackOff | le script copie la ConfigMap vers `/app` inexistant | `mkdir -p /app` avant la copie |

## Preuves

| | |
|---|---|
| ![Test applicatif](Images/capture-06-application-test-ok.png) | ![Trois backends](Images/capture-10-trois-backends-running.png) |
| Appel API réussi depuis le frontend | Trois Pods backend en Running |

## Contenu du dépôt

```text
index.html   rapport de TP (théorie, déploiement, tests, scaling)
Images/      captures de chaque étape
```

## Licence

Documentation sous licence [CC BY-NC-SA 4.0](LICENSE).
