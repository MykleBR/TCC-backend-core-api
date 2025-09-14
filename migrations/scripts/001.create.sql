-- 1. Tabela de estados (primeiro!)
CREATE TABLE state (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    uf VARCHAR(2) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
);

-- 2. Tabela de cidades
CREATE TABLE city (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    state_id UUID,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP,
    CONSTRAINT fk_city_state FOREIGN KEY (state_id) REFERENCES state (id) ON DELETE SET NULL
);

-- 3. Tabela de endereços
CREATE TABLE address (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    street VARCHAR(255),
    number VARCHAR(10),
    district VARCHAR(255),
    complement VARCHAR(255),
    reference VARCHAR(255),
    city_id UUID,
    state_id UUID,
    country VARCHAR(255),
    postal_code VARCHAR(20),
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP,
    CONSTRAINT fk_address_city FOREIGN KEY (city_id) REFERENCES city (id) ON DELETE SET NULL,
    CONSTRAINT fk_address_state FOREIGN KEY (state_id) REFERENCES state (id) ON DELETE SET NULL
);

-- 4. Tabela de pessoas
CREATE TABLE person (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    phone VARCHAR(20),
    birthday DATE,
    gender VARCHAR(50),
    nationality VARCHAR(255),
    contacts JSONB,
    person_type VARCHAR(50) NOT NULL,
    address_id UUID,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP,
    CONSTRAINT fk_person_address FOREIGN KEY (address_id) REFERENCES address (id) ON DELETE SET NULL
);

CREATE TABLE student_profile (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  person_id UUID NOT NULL,
  parent_id UUID NOT NULL,
  registration_number VARCHAR(100) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now(),
  deleted_at TIMESTAMP,
  CONSTRAINT fk_student_profile_person FOREIGN KEY (person_id) REFERENCES person (id) ON DELETE CASCADE,
  CONSTRAINT fk_student_profile_parent FOREIGN KEY (parent_id) REFERENCES person (id) ON DELETE CASCADE
);

CREATE TABLE employee_profile (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    person_id UUID NOT NULL,
    role VARCHAR(100) NOT NULL,
    sector VARCHAR(100),
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP,
    CONSTRAINT fk_employee_profile_person FOREIGN KEY (person_id) REFERENCES person (id) ON DELETE CASCADE
);

CREATE TABLE parent_profile (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    person_id UUID NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP,
    CONSTRAINT fk_parent_profile_person FOREIGN KEY (person_id) REFERENCES person (id) ON DELETE CASCADE
);

CREATE TABLE document_template (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL, -- ENUM simulada via aplicação
    content TEXT NOT NULL,
    default_watermark VARCHAR(255),
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
);

CREATE TABLE generated_document (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    template_id UUID NOT NULL,
    person_id UUID NOT NULL,
    data JSONB,
    file_url VARCHAR(500) NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_by_user_id UUID,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP,
    CONSTRAINT fk_generated_document_template FOREIGN KEY (template_id) REFERENCES document_template (id) ON DELETE CASCADE,
    CONSTRAINT fk_generated_document_person FOREIGN KEY (person_id) REFERENCES person (id) ON DELETE CASCADE
);

CREATE TABLE enrollment_certificate (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enrollment_id UUID NOT NULL,
    observation TEXT,
    period VARCHAR(50),
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
    -- FOREIGN KEY opcional para enrollment, depende da academic-api
);

CREATE TABLE academic_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL,
    grades JSONB NOT NULL,
    school_class_ids UUID[], -- array de UUIDs
    observations TEXT,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
    -- FOREIGN KEY opcional para student, depende da academic-api
);

