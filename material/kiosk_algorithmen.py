"""Lernmodul: aufsteigende Sortierung und Suche im Sonnenbad-Kiosk."""

def lineare_suche(werte, suchwert):
    for i in range(len(werte)):
        if werte[i] == suchwert:
            return i
    return -1

def binaere_suche(werte, suchwert):
    links = 0
    rechts = len(werte) - 1
    while links <= rechts:
        mitte = (links + rechts) // 2
        if werte[mitte] == suchwert:
            return mitte
        elif werte[mitte] < suchwert:
            links = mitte + 1
        else:
            rechts = mitte - 1
    return -1

def bubble_sort(werte):
    a = werte.copy()
    for i in range(len(a) - 1):
        for j in range(len(a) - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
    return a

def selection_sort(werte):
    a = werte.copy()
    for i in range(len(a) - 1):
        m = i
        for j in range(i + 1, len(a)):
            if a[j] < a[m]:
                m = j
        a[i], a[m] = a[m], a[i]
    return a
