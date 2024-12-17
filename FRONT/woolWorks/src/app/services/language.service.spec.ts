import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';
import { TranslateService } from '@ngx-translate/core';

describe('LanguageService', () => {
  let service: LanguageService;
  let translateService: jasmine.SpyObj<TranslateService>;

  beforeEach(() => {
    const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['setDefaultLang', 'use']);
    
    TestBed.configureTestingModule({
      providers: [
        LanguageService,
        { provide: TranslateService, useValue: translateServiceSpy }
      ]
    });

    service = TestBed.inject(LanguageService);
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('initializeLanguage', () => {
    beforeEach(() => {
      spyOn(localStorage, 'getItem');
      spyOn(localStorage, 'setItem');
    });

    it('should use saved language if it exists', () => {
      (localStorage.getItem as jasmine.Spy).and.returnValue('fr');
      
      service.initializeLanguage();

      expect(localStorage.getItem).toHaveBeenCalledWith('language');
      expect(localStorage.setItem).toHaveBeenCalledWith('language', 'fr');
      expect(translateService.setDefaultLang).toHaveBeenCalledWith('en');
      expect(translateService.use).toHaveBeenCalledWith('fr');
    });

    it('should use browser language if fr and no saved language', () => {
      (localStorage.getItem as jasmine.Spy).and.returnValue(null);
      spyOnProperty(navigator, 'language').and.returnValue('fr-FR');
      
      service.initializeLanguage();

      expect(localStorage.setItem).toHaveBeenCalledWith('language', 'fr');
      expect(translateService.setDefaultLang).toHaveBeenCalledWith('en');
      expect(translateService.use).toHaveBeenCalledWith('fr');
    });

    it('should use english for non-french browser language and no saved language', () => {
      (localStorage.getItem as jasmine.Spy).and.returnValue(null);
      spyOnProperty(navigator, 'language').and.returnValue('es-ES');
      
      service.initializeLanguage();

      expect(localStorage.setItem).toHaveBeenCalledWith('language', 'en');
      expect(translateService.setDefaultLang).toHaveBeenCalledWith('en');
      expect(translateService.use).toHaveBeenCalledWith('en');
    });
  });

  describe('changeLanguage', () => {
    beforeEach(() => {
      spyOn(localStorage, 'setItem');
    });

    it('should change language and save to localStorage', () => {
      service.changeLanguage('fr');

      expect(localStorage.setItem).toHaveBeenCalledWith('language', 'fr');
      expect(translateService.use).toHaveBeenCalledWith('fr');
    });
  });

  describe('getCurrentLanguage', () => {
    it('should return saved language if it exists', () => {
      spyOn(localStorage, 'getItem').and.returnValue('fr');
      
      const result = service.getCurrentLanguage();
      
      expect(result).toBe('fr');
      expect(localStorage.getItem).toHaveBeenCalledWith('language');
    });

    it('should return en if no saved language exists', () => {
      spyOn(localStorage, 'getItem').and.returnValue(null);
      
      const result = service.getCurrentLanguage();
      
      expect(result).toBe('en');
      expect(localStorage.getItem).toHaveBeenCalledWith('language');
    });
  });
});
