import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Hero } from '../hero';
import {FormsModule} from '@angular/forms';
// import { HEROES } from '../mock-heroes';
import { Observable, of } from 'rxjs';
import {
  NgIf,
  NgFor,
  UpperCasePipe,
} from '@angular/common';
import { HeroDetailComponent } from '../hero-detail/hero-detail.component';
import { HeroService } from '../hero.service';
import { MessageService } from '../message.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [CommonModule, FormsModule ,NgIf, NgFor, UpperCasePipe,HeroDetailComponent,RouterLink],
  templateUrl: './heroes.component.html',
  styleUrl: './heroes.component.css'
})
export class HeroesComponent implements OnInit {
  // heroes = HEROES;
  //! Stara wersja 1
  // getHeroes(): void {
  //   this.heroes = this.heroService.getHeroes();
  // }
  //! Stara wersja 2
  // getHeroes(): Observable<Hero[]> {
  //   const heroes = of(HEROES);
  //   return heroes;
  // }

  // hero: Hero = {
  //   id: 1,
  //   name: 'Windstorm'
  // }

  // onSelect(hero: Hero): void {
  //   this.selectedHero = hero;
  // }


    heroes: Hero[] = [];

    constructor(private heroService: HeroService) { }

    ngOnInit(): void {
      this.getHeroes();
    }

    getHeroes(): void {
      this.heroService.getHeroes()
      .subscribe(heroes => this.heroes = heroes);
    }

    add(name: string): void {
      name = name.trim();
      if (!name) { return; }
      this.heroService.addHero({ name } as Hero)
        .subscribe(hero => {
          this.heroes.push(hero);
        });
    }

    delete(hero: Hero): void {
      this.heroes = this.heroes.filter(h => h !== hero);
      this.heroService.deleteHero(hero.id).subscribe();
    }
}


