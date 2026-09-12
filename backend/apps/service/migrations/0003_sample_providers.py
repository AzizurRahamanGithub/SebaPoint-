from django.db import migrations


SAMPLES = [
    {
        'name': 'Karim Electric Works',
        'category': 'Electrician',
        'phone': '01711111111',
        'whatsapp_number': '01711111111',
        'area': 'Dhanmondi',
        'description': 'Home wiring, switch repair and new installation.',
    },
    {
        'name': 'Hasan Plumbing Service',
        'category': 'Plumber',
        'phone': '01822222222',
        'whatsapp_number': '01822222222',
        'area': 'Mirpur',
        'description': 'Bathroom leakage, pipe fitting and kitchen plumbing.',
    },
    {
        'name': 'Nusrat Home Tutor',
        'category': 'Tutor',
        'phone': '01933333333',
        'whatsapp_number': '01933333333',
        'area': 'Uttara',
        'description': 'SSC and HSC math, physics and english tutoring.',
    },
    {
        'name': 'Rafiq Carpentry',
        'category': 'Carpenter',
        'phone': '01644444444',
        'whatsapp_number': '01644444444',
        'area': 'Mohammadpur',
        'description': 'Furniture repair, door fitting and custom wood work.',
    },
]


def add_samples(apps, schema_editor):
    Category = apps.get_model('service', 'Category')
    ServiceProvider = apps.get_model('service', 'ServiceProvider')

    for item in SAMPLES:
        category = Category.objects.filter(name=item['category']).first()
        if not category:
            continue
        ServiceProvider.objects.get_or_create(
            name=item['name'],
            defaults={
                'category': category,
                'phone': item['phone'],
                'whatsapp_number': item['whatsapp_number'],
                'area': item['area'],
                'description': item['description'],
            },
        )


def remove_samples(apps, schema_editor):
    ServiceProvider = apps.get_model('service', 'ServiceProvider')
    names = [item['name'] for item in SAMPLES]
    ServiceProvider.objects.filter(name__in=names).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('service', '0002_default_categories'),
    ]

    operations = [
        migrations.RunPython(add_samples, remove_samples),
    ]
