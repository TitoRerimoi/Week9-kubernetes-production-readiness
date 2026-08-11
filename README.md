# KijaniKiosk Week 9 – Kubernetes Production Readiness

## Overview

This project takes the KijaniKiosk application from containerization into a Kubernetes-based deployment.

The focus of Week 9 was to build a practical Kubernetes environment with application configuration, secrets, service discovery, health checks, resource controls, scaling and ingress routing.

## Architecture

```text
                    Client
                      |
                      v
                NGINX Ingress
                kijani.local
                  /      \
                 /        \
                v          v
             /api      /payments
                |          |
                v          v
             kk-api    kk-payments
             Service      Service
                |          |
             2 Pods      3 Pods

