class Card {
    constructor(value, sign) {
        this.value = value;
        this.sign = sign;
    }

    // TODO: te būs kāršu metodes
}

class CardDeck {
    constructor(size) {
        this.cards = []
        this.values = [2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K", "A"];
        this.signs = ["♠", "♥", "♦", "♣"];
    }

    dealCards() {
        for (let i = 0; i <= this.values.length - 1; i++) {
            for (let j = 0; j <= this.signs.length - 1; j++) {
                this.cards.push(
                    new Card(this.values[i], this.signs[j])
                    )
            }
        }
    }

    shuffleDeck() {
        // make a copy if you don't want to modify the original array
        const newDeck = this.cards.slice(); 
      
        for (let i = newDeck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1)); // pick a random index from 0 to i
          [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];  // swap elements
        }
      
        this.cards = newDeck;
      }

    showCards() {
        console.log(this.cards);
    }

    reset() {
        this.cards = [];
        this.dealCards();
        this.shuffleDeck();
    }

    dealInitialCards(player) {
        blackJackDeck.reset();
        document.getElementById("points").textContent = "";

        const max = this.cards.length - 1;
        const min = 0;

        // divi indeksi
        var oneCardIndex = Math.floor(Math.random() * (max - min + 1)) + min;
        var otherCardIndex = Math.floor(Math.random() * (max - min + 1)) + min;

        // pārģenerē indeksu
        while (oneCardIndex == otherCardIndex) {
            otherCardIndex = Math.floor(Math.random() * (max - min + 1)) + min;
        }

        player.hand = [];

        player.hand.push(this.cards[oneCardIndex]);
        player.hand.push(this.cards[otherCardIndex]);

        if (oneCardIndex > otherCardIndex) {
            this.cards.splice(oneCardIndex, 1);
            this.cards.splice(otherCardIndex, 1);
        }
        else {
            this.cards.splice(otherCardIndex, 1);
            this.cards.splice(oneCardIndex, 1);
        }

        player1.showCards();
        this.showCards();

        document.getElementById("pickNextButton").disabled = false;
    }
}

class Player {
    constructor(username, order) {
        this.username = username;
        this.order = order;
        this.hand = [];
        this.active = true;
    }

    pickNextCard() {
        var skaits = blackJackDeck.cards.length - 1;
        var indekss = Math.floor(Math.random() * (skaits - 0 + 1)) + 0;

        this.hand.push(blackJackDeck.cards[indekss]);

        blackJackDeck.cards.splice(indekss, 1);
        console.log(blackJackDeck.cards);

        this.showCards();
    }

    stay() {
        this.active = false;

        var summa = 0;

        for (let card of this.hand) {
            if (card.value >= 2 || card.value <= 10) {
                summa += card.value;
            }
            else if (card.value == "J" || card.value == "K" || card.value == "Q") {
                summa += 10;
            }
            else {
                summa += 1;
            }
        }
        document.getElementById("points").textContent = summa;
        if (summa <= 21) {
            document.getElementById("points").style.color = "green";
        }
        else {
            document.getElementById("points").style.color = "red";
        }
        document.getElementById("pickNextButton").disabled = true;
    }

    showCards() {
        var handDiv = document.getElementById("hand");
        var paragraphs = handDiv.querySelectorAll("p");

        paragraphs.forEach(function(p) {
            p.remove();
        });
        // deprecated code
        /*for (let i = 0; i <= this.hand.length - 1; i++) {
            const cardElement = document.createElement("p");
            cardElement.textContent = this.hand[i].value + this.hand[i].sign;
            handDiv.append(cardElement);
        }*/

        for (let i = 0; i <= this.hand.length - 1; i++) {
            document.getElementById("hand").insertAdjacentHTML(
                "beforeEnd", `<div class="card">
                <div class="value">${this.hand[i].value}</div>
                <span class="sign">${this.hand[i].sign}</span>
                </div>`)
        }
    }
}



blackJackDeck = new CardDeck(52);
blackJackDeck.dealCards();
blackJackDeck.shuffleDeck();

player1 = new Player("gamer1", 1);
//blackJackDeck.dealInitialCards(player1);


