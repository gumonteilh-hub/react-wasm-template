pub fn hello_world() -> String {
    "Hello World! from Rust".to_string()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_chello_world() {
        let result = hello_world();
        assert_eq!(result, "Hello World! from Rust");
    }
}
