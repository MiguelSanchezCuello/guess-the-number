import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-guess-the-number',
  imports: [CommonModule, FormsModule],
  templateUrl: './guess-the-number.html',
  styleUrl: './guess-the-number.scss',
})
export class GuessTheNumber {
  secretNumber: number = this.generateRandomNumber();
  attemptsLeft: number = 10;
  userGuess: number | null = null;
  feedbackMessage: string = '';
  gameOver: boolean = false;

  private static readonly MAX_NUMBER: number = 100;
  private static readonly MAX_ATTEMPTS: number = 10;

  private generateRandomNumber(): number {
    return Math.floor(Math.random() * GuessTheNumber.MAX_NUMBER) + 1;
  }

  public isValidGuess(guess?: number): boolean {
    return (guess !== undefined && guess >= 1 && guess <= GuessTheNumber.MAX_NUMBER);
  }

  public submitGuess(): void {
    if (this.gameOver || this.userGuess === null || !this.isValidGuess(this.userGuess)) {
      this.feedbackMessage = `Please enter a valid number between 1 and ${GuessTheNumber.MAX_NUMBER}.`;
      return;
    }
    this.attemptsLeft--;
    this.evaluateGuess();
  }

  private evaluateGuess(): void {
    if (this.userGuess === this.secretNumber) {
      this.endGame(true);
    } else if (this.attemptsLeft <= 0) {
      this.endGame(false);
    } else if (this.userGuess! < this.secretNumber) {
      this.feedbackMessage = 'Too low! Try again.';
    } else {
      this.feedbackMessage = 'Too high! Try again.';
    }
  }

  public resetGame(): void {
    this.secretNumber = this.generateRandomNumber();
    this.attemptsLeft = GuessTheNumber.MAX_ATTEMPTS;
    this.userGuess = null;
    this.feedbackMessage = '';
    this.gameOver = false;
  }

  private endGame(isWin: boolean): void {
    this.gameOver = true;
    if (isWin) {
      this.feedbackMessage = `Congratulations! You've guessed the number ${this.secretNumber} correctly!`;
    } else {
      this.feedbackMessage = `Game Over! The correct number was ${this.secretNumber}.`;
    }
  }
}
