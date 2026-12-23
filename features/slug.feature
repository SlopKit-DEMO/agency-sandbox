Feature: URL slugs

  Scenario: A long title is cut at the last dash inside the limit
    Given the title "Hello World Again"
    When I slugify it with a maximum length of 12
    Then the slug is "hello-world"

  Scenario: A title with no dash inside the limit is cut at the limit
    Given the title "Hello World"
    When I slugify it with a maximum length of 5
    Then the slug is "hello"

  Scenario: A limit landing on a dash leaves no trailing dash
    Given the title "Hello World"
    When I slugify it with a maximum length of 6
    Then the slug is "hello"

  Scenario: A limit equal to the slug length keeps the whole slug
    Given the title "Hello World"
    When I slugify it with a maximum length of 11
    Then the slug is "hello-world"

  Scenario: A title without a maximum length keeps the whole slug
    Given the title "Hello World"
    When I slugify it
    Then the slug is "hello-world"

  Scenario: The limit applies to the finished slug, not the title
    Given the title "Zażółć, gęślą jaźń"
    When I slugify it with a maximum length of 15
    Then the slug is "zazolc-gesla"
