import { TestBed } from '@angular/core/testing';
import { LayoutService } from './layout.service';

describe('LayoutService', () => {
  let service: LayoutService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LayoutService);
  });

  it('mobileOpen starts as false', () => {
    expect(service.mobileOpen()).toBe(false);
  });

  it('mobileOpen can be set to true and back', () => {
    service.mobileOpen.set(true);
    expect(service.mobileOpen()).toBe(true);
    service.mobileOpen.set(false);
    expect(service.mobileOpen()).toBe(false);
  });
});
