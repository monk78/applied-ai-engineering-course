from pwdlib import PasswordHash

passwords = PasswordHash.recommended()

first = passwords.hash("correct horse battery")
second = passwords.hash("correct horse battery")
print(first)
print(second)
print(passwords.verify("correct horse battery", first))
print(passwords.verify("wrong", first))
