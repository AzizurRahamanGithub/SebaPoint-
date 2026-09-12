from django.db import migrations


DEFAULT_CATEGORIES = [
    'Electrician',
    'Plumber',
    'Tutor',
    'Carpenter',
    'Painter',
    'Cleaner',
    'AC Repair',
    'Driver',
]


def add_default_categories(apps, schema_editor):
    Category = apps.get_model('service', 'Category')
    for name in DEFAULT_CATEGORIES:
        Category.objects.get_or_create(name=name)


def remove_default_categories(apps, schema_editor):
    Category = apps.get_model('service', 'Category')
    Category.objects.filter(name__in=DEFAULT_CATEGORIES).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('service', '0001_initial'),
    ]

    operations = [
        migrations.RunPython(add_default_categories, remove_default_categories),
    ]
