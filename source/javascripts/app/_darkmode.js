//= require ../lib/_jquery

/*
Copyright 2008-2013 Concur Technologies, Inc.

Licensed under the Apache License, Version 2.0 (the "License"); you may
not use this file except in compliance with the License. You may obtain
a copy of the License at

  http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
License for the specific language governing permissions and limitations
under the License.
*/

(function (global) {
  'use strict';

  var STORAGE_KEY = 'slate-dark-mode';

  // Resolve the initial preference: an explicit saved choice wins, otherwise
  // fall back to the operating system / browser preference.
  function preferredMode() {
    var saved;
    try { saved = global.localStorage.getItem(STORAGE_KEY); } catch (e) { saved = null; }
    if (saved === 'dark' || saved === 'light') { return saved; }
    if (global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyMode(mode) {
    if (mode === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  function setupDarkMode() {
    applyMode(preferredMode());

    $('#dark-mode-toggle').on('click', function () {
      var isDark = document.body.classList.toggle('dark-mode');
      var mode = isDark ? 'dark' : 'light';
      try { global.localStorage.setItem(STORAGE_KEY, mode); } catch (e) { /* ignore */ }
    });
  }

  global.setupDarkMode = setupDarkMode;
})(window);
