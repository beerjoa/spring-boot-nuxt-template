# Spring Boot + Nuxt 3 Fullstack Boilerplate

이 프로젝트는 **Spring Boot 3.4** 백엔드와 **Nuxt 3** 프론트엔드로 구성된 최신 풀스택 웹 애플리케이션 템플릿입니다.  
**Java 21**과 **PostgreSQL**을 기반으로 하며, **Docker/Podman**을 이용한 컨테이너 기반 개발 환경이 완벽하게 구성되어 있습니다.

## 🛠 Tech Stack

### Backend

- **Framework**: Spring Boot 3.4.x
- **Language**: Java 21 (LTS)
- **Build Tool**: Gradle (Kotlin DSL)
- **Database**: PostgreSQL 16
- **Architecture**: Controller - Service - Repository (Clean Architecture 지향)
- **Security**: Spring Security (Stateless Config)

### Frontend

- **Framework**: Nuxt 3 (SSR Enabled)
- **Language**: TypeScript
- **State Management**: Composition API
- **Networking**: `useFetch` (Proxy setup to Backend)

### Infrastructure

- **Containerization**: Docker / Podman
- **Orchestration**: docker-compose (Podman-compatible)

---

## 📂 Project Structure

모노레포(Monorepo) 스타일로 구성되어 있으며 다음과 같은 디렉토리 구조를 가집니다.

```bash
spring-boot-nuxt/
├── backend/                  # Spring Boot 백엔드 소스
│   ├── src/main/java/
│   │   └── com.example.demo/
│   │       ├── config/       # Security 설정 등
│   │       ├── controller/   # REST API 컨트롤러
│   │       └── dto/          # Java Record 기반 DTO
│   ├── Dockerfile            # 백엔드 이미지 빌드 설정
│   └── build.gradle.kts      # Gradle 빌드 스크립트
│
├── frontend/                 # Nuxt 프론트엔드 소스
│   ├── app/                  # Vue 컴포넌트 및 페이지
│   │   └── app.vue           # 메인 진입 (Hello World 예제 포함)
│   ├── nuxt.config.ts        # Nuxt 설정 (API Proxy 포함)
│   └── Dockerfile            # 프론트엔드 이미지 빌드 설정
│
├── docker-compose.yml        # 전체 서비스 오케스트레이션 설정
└── start-podman.sh           # Podman 간편 실행 스크립트
```

---

## 🚀 Getting Started

이 프로젝트는 로컬에 Java나 Node.js가 설치되어 있지 않아도, **Container Runtime (Docker 또는 Podman)** 만 있다면 즉시 실행 가능합니다.

### Prerequisites

- Docker Desktop 또는 Podman
- (선택) `docker-compose` 또는 `podman-compose`

### Installation & Run

1. **프로젝트 클론**

   ```bash
   git clone <repository-url>
   cd spring-boot-nuxt
   ```

2. **애플리케이션 실행**
   컨테이너 이미지를 빌드하고 실행합니다.

   **Docker 사용 시:**

   ```bash
   docker-compose up --build
   ```

   **Podman 사용 시 (추천):**

   ```bash
   # 스크립트 실행 (권장)
   ./start-podman.sh

   # 또는 직접 실행
   podman compose up --build
   ```

3. **접속 확인**
   - **Frontend (Web)**: [http://localhost:3000](http://localhost:3000)  
     → 접속 시 "Hello from Spring Boot!" 메시지와 타임스탬프가 표시되면 성공입니다.
   - **Backend (API)**: [http://localhost:8080/api/hello](http://localhost:8080/api/hello)

---

## 💡 Key Features

### 1. "Hello World" Flow

- **Frontend**: Nuxt의 `useFetch('/api/hello')`를 통해 SSR(Server Side Rendering) 시점에 백엔드 API를 호출합니다.
- **Proxy**: `/api/**` 경로로 가는 요청은 Docker 네트워크 내부의 `backend` 컨테이너로 자동 프록시됩니다.
- **Backend**: Java Record(`HelloResponse`)를 사용하여 간결하고 불변(immutable)한 JSON 응답을 반환합니다.

### 2. Spring Security Setup

- 기본적으로 Spring Security가 적용되어 있습니다.
- `/api/hello` 엔드포인트는 인증 없이 접근 가능(`permitAll`)하도록 설정되어 있으며, 그 외 요청은 인증을 요구하는 안전한 기본 구성을 따릅니다.
- `SecurityConfig.java`에서 설정 내용을 확인할 수 있습니다.

### 3. Container Ready

- **Multistage Build**: Backend(Gradle), Frontend(Node) 모두 멀티스테이지 빌드를 사용하여 최종 이미지 크기를 최적화했습니다.
- **Docker Compose**: DB, Backend, Frontend 3개의 컨테이너가 하나의 네트워크로 묶여 유기적으로 통신합니다.

---

## 📝 License

This project is licensed under the MIT License.
