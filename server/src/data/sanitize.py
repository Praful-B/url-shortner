def main():
    with open("words.txt", "r") as file:
        data = file.read()
        words = data.splitlines() # len(words) = 3000
        final = []
        for word in words:
            if len(word) < 3:
                continue




if __name__ == "__main__":
    main()


