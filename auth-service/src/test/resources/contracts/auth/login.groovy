import org.springframework.cloud.contract.spec.Contract

Contract.make {
    description "Successful student login"

    request {
        method POST()
        url "/api/auth/login"
        headers {
            contentType(applicationJson())
        }
        body(
            email: "student@gmail.com",
            password: "Test@123"
        )
    }

    response {
        status OK()
        headers {
            contentType(applicationJson())
        }
        body(
            message: "Login successful",
            email: "student@gmail.com",
            role: "STUDENT",
            token: $(regex("[A-Za-z0-9._-]+"))
        )
    }
}